// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import LabsOverviewPage from "@/app/labs/page";
import LabWorkspace, {
  type VirtualLabRenderContext,
} from "@/components/labs/LabWorkspace";
import SimulationWorkbench, {
  type SimulationItem,
} from "@/components/labs/SimulationWorkbench";
import { curriculum } from "@/data/curriculum";
import { aiLab } from "@/data/labs/ai";
import { biologyLab } from "@/data/labs/biology";
import { chemistryLab } from "@/data/labs/chemistry";
import { mathematicsLab } from "@/data/labs/mathematics";
import { physicsLab } from "@/data/labs/physics";
import { SIMULATION_CATALOG } from "@/data/labs/simulationCatalog";

const LABS = [biologyLab, chemistryLab, physicsLab, mathematicsLab, aiLab];

const EXPECTED_COUNTS = {
  chemistry: 11,
  biology: 8,
  physics: 14,
  mathematics: 10,
  ai: 8,
} as const;

const EXPECTED_TOTAL = 51;

const benchItems: SimulationItem[] = [
  {
    id: "first",
    label: "First simulation",
    blurb: "The default item.",
    element: <div data-testid="first-sim">First content</div>,
  },
  {
    id: "second",
    label: "Second simulation",
    blurb: "The alternative item.",
    element: <div data-testid="second-sim">Second content</div>,
  },
];

beforeEach(() => {
  window.history.replaceState(null, "", "/");
  window.localStorage.clear();
  Object.defineProperty(window.HTMLElement.prototype, "scrollIntoView", {
    configurable: true,
    value: vi.fn(),
  });
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("SimulationWorkbench default behavior", () => {
  it("shows the first simulation by default and preserves manual selection", () => {
    render(<SimulationWorkbench items={benchItems} />);

    expect(screen.getByTestId("first-sim")).toBeTruthy();
    expect(screen.queryByTestId("second-sim")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: /Second simulation/ }));

    expect(screen.getByTestId("second-sim")).toBeTruthy();
    expect(screen.queryByTestId("first-sim")).toBeNull();
  });

  it("falls back to the first simulation when a controlled id is unknown", () => {
    render(<SimulationWorkbench items={benchItems} activeId="not-a-simulation" />);

    expect(screen.getByTestId("first-sim")).toBeTruthy();
    expect(screen.queryByTestId("second-sim")).toBeNull();
  });
});

describe("lesson-to-simulation navigation", () => {
  it("opens the simulation linked from the lesson and updates the hash", () => {
    const biologyItems: SimulationItem[] = SIMULATION_CATALOG.biology.map((simulation) => ({
      ...simulation,
      element: (
        <div data-testid={`sim-${simulation.id}`}>{simulation.label} model</div>
      ),
    }));

    render(
      <LabWorkspace
        lab={biologyLab}
        virtualLab={({
          selectedSimulationId,
          onSimulationSelect,
        }: VirtualLabRenderContext) => (
          <SimulationWorkbench
            items={biologyItems}
            activeId={selectedSimulationId}
            onActiveChange={onSimulationSelect}
          />
        )}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /Open virtual lab/i }));

    expect(screen.getByTestId("sim-cell-division")).toBeTruthy();
    expect(window.location.hash).toBe("#virtual/cell-division");

    fireEvent.click(screen.getByRole("button", { name: "Lessons" }));
    fireEvent.click(
      screen.getByRole("button", {
        name: /Plant Biology, Transport and Photosynthesis/,
      }),
    );
    fireEvent.click(screen.getByRole("button", { name: /Open virtual lab/i }));

    expect(screen.getByTestId("sim-photosynthesis")).toBeTruthy();
    expect(screen.queryByTestId("sim-cell-division")).toBeNull();
    expect(window.location.hash).toBe("#virtual/photosynthesis");
  });

  it("opens the default virtual lab when no lesson simulation is selected", () => {
    const biologyItems: SimulationItem[] = SIMULATION_CATALOG.biology.map((simulation) => ({
      ...simulation,
      element: (
        <div data-testid={`sim-${simulation.id}`}>{simulation.label} model</div>
      ),
    }));

    render(
      <LabWorkspace
        lab={biologyLab}
        virtualLab={({ selectedSimulationId, onSimulationSelect }: VirtualLabRenderContext) => (
          <SimulationWorkbench
            items={biologyItems}
            activeId={selectedSimulationId}
            onActiveChange={onSimulationSelect}
          />
        )}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Virtual Lab" }));

    expect(window.location.hash).toBe("#virtual");
    expect(screen.getByTestId("sim-osmosis")).toBeTruthy();
  });

  it("opens a specific simulation from a direct virtual-lab link", async () => {
    window.history.replaceState(null, "", "#virtual/photosynthesis");

    render(
      <LabWorkspace
        lab={biologyLab}
        virtualLab={({ selectedSimulationId }: VirtualLabRenderContext) => (
          <output data-testid="selected-simulation">{selectedSimulationId ?? "default"}</output>
        )}
      />,
    );

    await waitFor(() => {
      expect(screen.getByTestId("selected-simulation").textContent).toBe("photosynthesis");
    });
  });

  it("restores the lesson view when browser history returns to a lesson hash", () => {
    render(
      <LabWorkspace
        lab={biologyLab}
        virtualLab={({ selectedSimulationId }: VirtualLabRenderContext) => (
          <output data-testid="selected-simulation">{selectedSimulationId ?? "default"}</output>
        )}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /Open virtual lab/i }));
    expect(screen.getByTestId("selected-simulation").textContent).toBe("cell-division");

    act(() => {
      window.history.replaceState(null, "", "#plant-biology");
      window.dispatchEvent(new PopStateEvent("popstate"));
    });

    expect(screen.getByRole("button", { name: /Open virtual lab/i })).toBeTruthy();
    expect(screen.queryByTestId("selected-simulation")).toBeNull();
  });

  it.each(LABS.map((lab) => [lab.id, lab] as const))(
    "opens the first lesson's mapped simulation in the %s laboratory",
    (_labId, lab) => {
      const expectedSimulationId = lab.lessons[0]?.simulationId;
      expect(expectedSimulationId).toBeTruthy();

      render(
        <LabWorkspace
          lab={lab}
          virtualLab={({ selectedSimulationId }: VirtualLabRenderContext) => (
            <output data-testid="selected-simulation">
              {selectedSimulationId ?? "default"}
            </output>
          )}
        />,
      );

      fireEvent.click(screen.getByRole("button", { name: /Open virtual lab/i }));

      expect(screen.getByTestId("selected-simulation").textContent).toBe(
        expectedSimulationId,
      );
      expect(window.location.hash).toBe(`#virtual/${expectedSimulationId}`);
    },
  );
});

describe("/labs overview counts", () => {
  it("renders experiment and lesson counts derived from the data", () => {
    render(<LabsOverviewPage />);

    expect(screen.getByText(`${EXPECTED_TOTAL} safe virtual experiments`)).toBeTruthy();
    expect(screen.getByText(`${curriculum.length} structured lessons`)).toBeTruthy();

    const cards = [
      { labId: "chemistry", name: "Chemistry Laboratory" },
      { labId: "biology", name: "Biology Laboratory" },
      { labId: "physics", name: "Physics Laboratory" },
      { labId: "mathematics", name: "Mathematics & Computational Science" },
      { labId: "ai", name: "AI Science Laboratory" },
    ] as const;

    for (const { labId, name } of cards) {
      const card = screen.getByRole("link", { name: new RegExp(name) });
      expect(
        within(card).getByText(`${EXPECTED_COUNTS[labId]} virtual experiments`),
      ).toBeTruthy();
      const lessonCount = curriculum.filter((unit) => unit.labId === labId).length;
      expect(within(card).getByText(`${lessonCount} lessons`)).toBeTruthy();
      expect(lessonCount).toBeGreaterThan(0);
    }
  });
});
