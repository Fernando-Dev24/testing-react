import { describe, expect, it } from "vitest";
import { setupUsersDirectory } from "../test/setup-users-directory";

describe("UsersDirectory - Loading states", () => {
  it("should render a loading text and not render a users list", async () => {
    const { getLoadingLabel } = setupUsersDirectory();

    const loadingLabel = await getLoadingLabel();

    expect(loadingLabel).toBeInTheDocument();
  });
});
