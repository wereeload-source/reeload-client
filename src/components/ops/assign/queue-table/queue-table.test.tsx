import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueueTable } from "@/components/ops/assign/queue-table";
import { get, post } from "@/lib/api/helpers";
import type { Candidate, QueueJob } from "@/lib/types";
import { renderWithQuery } from "@/test/query";

vi.mock("@/lib/api/helpers", () => ({ get: vi.fn(), post: vi.fn() }));

const job: QueueJob = {
  id: "j1",
  code: "RL-1001",
  client_name: "Asha Films",
  client_phone: "1",
  status: "confirmed",
  city: "Hyderabad",
  area: "Kondapur",
  address: null,
  maps_url: null,
  starts_at: "2026-12-03T04:30:00.000Z",
  duration_minutes: 120,
  onsite_contact_name: null,
  onsite_contact_phone: null,
  brief: "Two reels",
  consent: true,
  confirmed_at: null,
  created_at: "",
  assignments: [],
  flagged: true,
  hours_to_start: 10,
  last_release: null,
};
const candidate = (id: string, name: string, availability: Candidate["availability"]): Candidate => ({
  id,
  full_name: name,
  phone: null,
  kind: "full_time",
  base_city: "Hyderabad",
  same_city: true,
  availability,
  shoots_next7_days: 1,
  month_minutes: 90,
});

async function openPicker() {
  renderWithQuery(<QueueTable jobs={[job]} />);
  await userEvent.click(screen.getByRole("button", { name: "Assign RL-1001" }));
  return screen.findByRole("dialog");
}

describe("QueueTable", () => {
  it("offers only free reelmakers, explains the rest, and assigns the chosen one", async () => {
    vi.mocked(get).mockResolvedValue([candidate("r1", "Ravi", "free"), candidate("r2", "Meera", "leave")]);
    vi.mocked(post).mockResolvedValue({});
    const dialog = await openPicker();

    const list = await within(dialog).findByRole("radiogroup", { name: "Free reelmakers" });
    expect(get).toHaveBeenCalledWith("/jobs/j1/candidates");
    expect(within(list).queryByRole("radio", { name: /Meera/ })).not.toBeInTheDocument();
    expect(within(dialog).getByText("Not listed: 1 reelmaker who is booked or on leave.")).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: "Assign and block time" })).toBeDisabled();

    await userEvent.click(within(list).getByRole("radio", { name: /Ravi/ }));
    await userEvent.click(within(dialog).getByRole("button", { name: "Assign and block time" }));
    await waitFor(() => expect(post).toHaveBeenCalledWith("/jobs/j1/assign", { reelmaker_id: "r1" }));
  });

  it("shows the API's refusal instead of failing silently", async () => {
    vi.mocked(get).mockResolvedValue([candidate("r1", "Ravi", "free")]);
    vi.mocked(post).mockRejectedValue(new Error("Ravi already has a shoot at that time"));
    const dialog = await openPicker();
    await userEvent.click(await within(dialog).findByRole("radio", { name: /Ravi/ }));
    await userEvent.click(within(dialog).getByRole("button", { name: "Assign and block time" }));
    expect(await within(dialog).findByText("Ravi already has a shoot at that time")).toBeInTheDocument();
  });

  it("fetches who is free again after a refusal and drops the pick", async () => {
    vi.mocked(get).mockResolvedValue([candidate("r1", "Ravi", "free")]);
    vi.mocked(post).mockRejectedValue(new Error("Ravi was just booked"));
    const dialog = await openPicker();
    await userEvent.click(await within(dialog).findByRole("radio", { name: /Ravi/ }));
    vi.mocked(get).mockClear();
    await userEvent.click(within(dialog).getByRole("button", { name: "Assign and block time" }));
    await waitFor(() => expect(get).toHaveBeenCalledWith("/jobs/j1/candidates"));
    expect(within(dialog).getByRole("button", { name: "Assign and block time" })).toBeDisabled();
  });

  it("says so when there is nothing to assign", () => {
    renderWithQuery(<QueueTable jobs={[]} />);
    expect(screen.getByText("Every confirmed job has a reelmaker.")).toBeInTheDocument();
  });
});
