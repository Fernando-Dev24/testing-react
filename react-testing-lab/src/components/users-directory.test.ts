import { describe, expect, it } from "vitest";
import { setupUsersDirectory } from "../test/setup-users-directory";
import { http, HttpResponse } from "msw";
import { server } from "../mocks/server";
import { mockResponseExamples } from "../mocks/handlers";
import { screen } from "@testing-library/react";
import { userService } from "../core/services/user.service";

const ENDPOINT = "https://jsonplaceholder.typicode.com/users";

describe("UsersDirectory - Loading states", () => {
  server.use(
    http.get(ENDPOINT, async () => {
      return new Promise(() => {});
    }),
  );

  it("should render a loading text and not render a users list", async () => {
    const loading = true;

    const { getLoadingLabel, getUsersContainer } = setupUsersDirectory();

    const loadingLabel = await getLoadingLabel();
    expect(loadingLabel).toBeInTheDocument();

    if (loading && loadingLabel) {
      const usersContainer = await getUsersContainer();
      expect(usersContainer).not.toBeInTheDocument();
    }
  });
});

describe("Users Directory - Success states", () => {
  it("should loading dissapear when fetch returns successful response", async () => {
    const { waitRemoveLoadingLabel } = setupUsersDirectory();

    await waitRemoveLoadingLabel();
    expect(screen.queryByLabelText("loading")).not.toBeInTheDocument();
  });

  it("should API returns 2 users", async () => {
    const resp = await userService.getUsers();
    expect(resp).toHaveLength(2);
  });

  it("should render the two users return from the API request", async () => {
    const { getUserItems } = setupUsersDirectory();

    const items = await getUserItems();

    expect(items).toHaveLength(2);
    expect(screen.getByText(mockResponseExamples[0].name)).toBeInTheDocument();
    expect(screen.getByText(mockResponseExamples[0].email)).toBeInTheDocument();
    expect(screen.getByText(mockResponseExamples[1].name)).toBeInTheDocument();
    expect(screen.getByText(mockResponseExamples[1].email)).toBeInTheDocument();
  });
});

describe("Users Directory - Success states", () => {
  it("should API returns an empty array", async () => {
    server.use(
      http.get(ENDPOINT, () => {
        return HttpResponse.json([]);
      }),
    );

    const users = await userService.getUsers();
    expect(users).toHaveLength(0);
  });

  it("should render an empty state message", async () => {
    server.use(
      http.get(ENDPOINT, () => {
        return HttpResponse.json([]);
      }),
    );

    const { getEmptyStateMessage } = setupUsersDirectory();
    expect(await getEmptyStateMessage()).toBeInTheDocument();
  });
});
