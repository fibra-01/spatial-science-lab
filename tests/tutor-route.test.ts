import { afterEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/tutor/route";

const originalApiKey = process.env.OPENAI_API_KEY;
const fetchMock = vi.fn();

function request(body: unknown) {
  return new Request("http://localhost/api/tutor", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

afterEach(() => {
  if (originalApiKey === undefined) delete process.env.OPENAI_API_KEY;
  else process.env.OPENAI_API_KEY = originalApiKey;
  vi.unstubAllGlobals();
  fetchMock.mockReset();
});

describe("POST /api/tutor", () => {
  it("rejects malformed JSON with a clear client error", async () => {
    const response = await POST(new Request("http://localhost/api/tutor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{",
    }));

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toMatchObject({
      error: "Send a valid JSON request.",
    });
  });

  it("rejects unknown subjects and invalid question lengths", async () => {
    const unknownSubject = await POST(request({
      subject: "Geography",
      question: "Explain this topic",
    }));
    const shortQuestion = await POST(request({
      subject: "Biology",
      question: "ok",
    }));

    expect(unknownSubject.status).toBe(400);
    expect(shortQuestion.status).toBe(400);
  });

  it("uses the local curriculum tutor when no API key is configured", async () => {
    delete process.env.OPENAI_API_KEY;
    vi.stubGlobal("fetch", fetchMock);

    const response = await POST(request({
      subject: "Biology",
      question: "Explain photosynthesis and its importance.",
    }));
    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(payload.local).toBe(true);
    expect(typeof payload.answer).toBe("string");
    expect(payload.answer.length).toBeGreaterThan(0);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("uses the server-side API key for the optional external tutor", async () => {
    process.env.OPENAI_API_KEY = "test-server-key";
    fetchMock.mockResolvedValue(new Response(JSON.stringify({
      choices: [{ message: { content: "Photosynthesis converts light energy into chemical energy." } }],
    }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    }));
    vi.stubGlobal("fetch", fetchMock);

    const response = await POST(request({
      subject: "Biology",
      question: "What is photosynthesis?",
    }));
    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(payload.answer).toContain("Photosynthesis");
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [, options] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect((options.headers as Record<string, string>).Authorization).toBe("Bearer test-server-key");
    expect(JSON.stringify(payload)).not.toContain("test-server-key");
  });


  it("rejects tutor requests larger than the bounded JSON body limit", async () => {
    const response = await POST(request({
      subject: "Biology",
      question: "x".repeat(8200),
    }));

    expect(response.status).toBe(413);
    await expect(response.json()).resolves.toMatchObject({
      error: "The tutor request is too large.",
    });
  });

  it("returns a retry delay when a client reaches the request limit", async () => {
    delete process.env.OPENAI_API_KEY;
    const makeAddressedRequest = () => new Request("http://localhost/api/tutor", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "203.0.113.77",
      },
      body: JSON.stringify({
        subject: "Biology",
        question: "Explain photosynthesis.",
      }),
    });

    const responses = [];
    for (let index = 0; index < 9; index += 1) {
      responses.push(await POST(makeAddressedRequest()));
    }

    expect(responses.slice(0, 8).every((response) => response.status === 200)).toBe(true);
    expect(responses[8].status).toBe(429);
    expect(responses[8].headers.get("Retry-After")).toBe("600");
  });

  it("returns a controlled gateway error when the external service fails", async () => {
    process.env.OPENAI_API_KEY = "test-server-key";
    fetchMock.mockRejectedValue(new Error("network unavailable"));
    vi.stubGlobal("fetch", fetchMock);

    const response = await POST(request({
      subject: "Physics",
      question: "Explain Newton's second law.",
    }));

    expect(response.status).toBe(502);
    await expect(response.json()).resolves.toMatchObject({
      error: "The OpenAI service could not be reached. Please try again shortly.",
    });
  });
});
