// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import TutorChat from "@/components/tutor/TutorChat";
import { aiLab } from "@/data/labs/ai";
import { biologyLab } from "@/data/labs/biology";
import { chemistryLab } from "@/data/labs/chemistry";
import { mathematicsLab } from "@/data/labs/mathematics";
import { physicsLab } from "@/data/labs/physics";
import { answerTutorRequest } from "@/lib/tutor";

vi.mock("@/lib/tutor", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/tutor")>();
  return {
    ...actual,
    answerTutorRequest: vi.fn(actual.answerTutorRequest),
  };
});

const ALL_LESSONS = [
  biologyLab,
  chemistryLab,
  physicsLab,
  mathematicsLab,
  aiLab,
].flatMap((lab) => lab.lessons);

let fetchSpy: ReturnType<typeof vi.fn>;

function ask(question: string) {
  const input = screen.getByLabelText("Ask the study tutor a question");
  fireEvent.change(input, { target: { value: question } });
  fireEvent.click(screen.getByRole("button", { name: "Send" }));
}

async function findRenderedQuizQuestion() {
  let rendered: (typeof ALL_LESSONS)[number]["quiz"][number] | undefined;
  await waitFor(() => {
    for (const lesson of ALL_LESSONS) {
      for (const question of lesson.quiz) {
        if (screen.queryByText(question.question)) {
          rendered = question;
          return;
        }
      }
    }
    throw new Error("Quiz question was not rendered");
  });
  if (!rendered) throw new Error("Quiz question lookup failed");
  return rendered;
}

beforeEach(() => {
  delete process.env.OPENAI_API_KEY;
  vi.mocked(answerTutorRequest).mockClear();
  fetchSpy = vi.fn(() => {
    throw new Error("Network access is not allowed in the tutor");
  });
  vi.stubGlobal("fetch", fetchSpy);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("TutorChat local deterministic tutor", () => {
  it("works with OPENAI_API_KEY absent and performs no fetch or API call", async () => {
    expect(process.env.OPENAI_API_KEY).toBeUndefined();
    render(<TutorChat />);

    ask("Explain photosynthesis simply");

    expect(screen.getByText(/Searching the curated lessons/)).toBeTruthy();
    const thinkingButton = screen.getByRole("button", { name: "Thinking" });
    expect((thinkingButton as HTMLButtonElement).disabled).toBe(true);

    const sourceLink = await screen.findByRole("link", {
      name: /Biology · Plant Biology, Transport and Photosynthesis/i,
    });
    expect(sourceLink.getAttribute("href")).toBe(
      "/labs/biology#plant-biology"
    );
    expect(screen.getByText("Grounded in")).toBeTruthy();
    expect(screen.getByText(/Follow-up context:/i)).toBeTruthy();
    expect(
      screen.getByRole("link", { name: /Open this lesson/i }).getAttribute("href")
    ).toBe("/labs/biology#plant-biology");
    expect(
      screen
        .getByRole("link", { name: /Open the virtual lab/i })
        .getAttribute("href")
    ).toBe("/labs/biology#virtual");
    expect(
      screen.getAllByRole("button", {
        name: /What virtual experiments are available for Plant Biology/i,
      }).length
    ).toBeGreaterThan(0);

    expect(screen.queryByText(/Searching the curated lessons/)).toBeNull();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("sends the active lesson as follow-up context with each question", async () => {
    render(<TutorChat />);

    ask("Explain photosynthesis simply");
    await screen.findByRole("link", {
      name: /Biology · Plant Biology, Transport and Photosynthesis/i,
    });
    expect(screen.getByText(/Follow-up context:/i)).toBeTruthy();

    ask("give an example");
    await screen.findByText(/Worked example — /);

    const lastCall =
      vi.mocked(answerTutorRequest).mock.calls.at(-1)?.[0];
    expect(lastCall?.message).toBe("give an example");
    expect(lastCall?.focusLabId).toBe("biology");
    expect(lastCall?.focusLessonId).toBe("plant-biology");
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("renders quiz cards and checks an answer", async () => {
    render(<TutorChat />);

    ask("Quiz me on neural networks");
    const question = await findRenderedQuizQuestion();

    fireEvent.click(screen.getByText(question.options[question.answer]));
    fireEvent.click(screen.getByRole("button", { name: "Check answer" }));

    expect(screen.getByText("Correct — well done.")).toBeTruthy();
    expect(screen.getByText(question.explanation)).toBeTruthy();
    expect(screen.getByText("Grounded in")).toBeTruthy();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("renders experiment explanations and actions locally", async () => {
    render(<TutorChat />);

    ask("What virtual experiments are available in Chemistry?");
    await screen.findByText(/Safe virtual experiments in Chemistry Laboratory/);

    expect(
      screen.getByRole("link", { name: /Open the Chemistry virtual lab/i }).getAttribute(
        "href"
      )
    ).toBe("/labs/chemistry#virtual");
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("shows local errors and recovers on the next question", async () => {
    vi.mocked(answerTutorRequest).mockImplementationOnce(() => {
      throw new Error("Local retrieval failed.");
    });
    render(<TutorChat />);

    ask("Explain photosynthesis simply");
    const alert = await screen.findByRole("alert");
    expect(alert.textContent).toContain("Local retrieval failed.");
    expect(screen.queryByText(/Searching the curated lessons/)).toBeNull();

    ask("Explain photosynthesis simply");
    await screen.findByRole("link", {
      name: /Biology · Plant Biology, Transport and Photosynthesis/i,
    });
    expect(screen.queryByRole("alert")).toBeNull();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("applies the selected lab focus to a request", async () => {
    render(<TutorChat />);

    fireEvent.change(
      screen.getByLabelText("Focus tutor on one laboratory"),
      { target: { value: "chemistry" } }
    );
    ask("What virtual experiments are available?");

    await screen.findByText(/Safe virtual experiments in Chemistry Laboratory/);
    const lastCall = vi.mocked(answerTutorRequest).mock.calls.at(-1)?.[0];
    expect(lastCall?.labId).toBe("chemistry");
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("runs a suggestion button as the next question", async () => {
    render(<TutorChat />);

    ask("Explain photosynthesis simply");
    const suggestion = await screen.findByRole("button", {
      name: "Give a worked example on Plant Biology, Transport and Photosynthesis",
    });
    fireEvent.click(suggestion);

    await screen.findByText(/Worked example — /);
    const lastCall = vi.mocked(answerTutorRequest).mock.calls.at(-1)?.[0];
    expect(lastCall?.message).toBe(
      "Give a worked example on Plant Biology, Transport and Photosynthesis"
    );
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("clears the conversation and follow-up context", async () => {
    render(<TutorChat />);

    ask("Explain photosynthesis simply");
    await screen.findByText(/Follow-up context:/i);

    fireEvent.click(screen.getByRole("button", { name: /Clear chat/i }));
    expect(screen.queryByText(/Follow-up context:/i)).toBeNull();
    expect(screen.getByText(/Hello! I am the Spatial Science Lab study tutor/i)).toBeTruthy();
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});
