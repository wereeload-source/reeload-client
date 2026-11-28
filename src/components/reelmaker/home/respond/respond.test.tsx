import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Respond } from "@/components/reelmaker/home/respond";
import { post } from "@/lib/api/helpers";
import { renderWithQuery } from "@/test/query";

vi.mock("@/lib/api/helpers", () => ({ post: vi.fn().mockResolvedValue({}) }));

describe("reelmaker accept / decline", () => {
  it("accepts in one tap", async () => {
    renderWithQuery(<Respond jobId="j1" />);
    await userEvent.click(screen.getByRole("button", { name: "Accept" }));
    await waitFor(() => expect(post).toHaveBeenCalledWith("/me/shoots/j1/respond", { accept: true }));
  });

  it("asks for a reason before declining", async () => {
    renderWithQuery(<Respond jobId="j1" />);
    await userEvent.click(screen.getByRole("button", { name: "Decline" }));
    await userEvent.type(await screen.findByLabelText(/Why can.t you do it/), "Unwell today");
    await userEvent.click(screen.getAllByRole("button", { name: "Decline" }).at(-1)!);
    await waitFor(() => expect(post).toHaveBeenCalledWith("/me/shoots/j1/respond", { accept: false, reason: "Unwell today" }));
  });
});
