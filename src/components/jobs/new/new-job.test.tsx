import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { JobForm } from "@/components/jobs/form";
import { EMPTY_JOB } from "@/components/jobs/form/values";
import { parseNewJob } from "@/lib/jobs/form";
import { renderWithQuery } from "@/test/query";

describe("Create job form", () => {
  it("lists what is missing and keeps what was typed", async () => {
    const user = userEvent.setup();
    const onSave = vi.fn((f: FormData) => parseNewJob(f).errors);
    renderWithQuery(<JobForm initial={EMPTY_JOB} pending={false} failed={null} cancelHref="/jobs" onSave={onSave} />);

    await user.type(screen.getByRole("textbox", { name: /Phone number/ }), "98663 2145");
    await user.click(screen.getByRole("button", { name: "Save as draft" }));

    expect(screen.getByText(/fields to save this job/)).toBeInTheDocument();
    // Both the phone and the WhatsApp number that copies it.
    expect(screen.getAllByText("Enter a 10-digit mobile number")).toHaveLength(2);
    expect(screen.getByText("Consent is required to create a job.")).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: /Phone number/ })).toHaveValue("98663 2145");
  });

  it("copies the phone to WhatsApp and shows the price in the summary", async () => {
    const user = userEvent.setup();
    renderWithQuery(<JobForm initial={EMPTY_JOB} pending={false} failed={null} cancelHref="/jobs" onSave={() => undefined} />);

    await user.type(screen.getByRole("textbox", { name: /Phone number/ }), "9866321457");
    await user.type(screen.getByRole("textbox", { name: /Agreed amount/ }), "18000");

    expect(screen.getByRole("textbox", { name: /WhatsApp number/ })).toHaveValue("9866321457");
    expect(screen.getByText("₹18,000")).toBeInTheDocument();
  });
});
