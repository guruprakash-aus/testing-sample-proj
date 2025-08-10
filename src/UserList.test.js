import { render, screen, within } from "@testing-library/react";
import UserList from "./UserList";

function renderComponent() {
  const users = [
    { name: "Guru", email: "gurur@gmail.com" },
    { name: "Sindhiya", email: "sindhya@gmail.com" },
  ];

  render(<UserList users={users} />);

  return {
    users,
  };
}

test("render the correct number of rows", () => {
  // 1. Render the component

  renderComponent();
  //   const users = [
  //     { name: "Guru", email: "gurur@gmail.com" },
  //     { name: "Sindhiya", email: "sindhya@gmail.com" },
  //   ];

  //   const { container } = render(<UserList users={users} />);

  // 2. Find all the rows in the table

    screen.logTestingPlaygroundURL();
  //   const rows = screen.getAllByRole("row");
  const rows = within(screen.getByTestId("users")).getAllByRole("row");

  //eslint-disable-next-line
  //   const rows = container.querySelectorAll("tbody tr");

  // 3. Assertion: correct number of rows in the table
  expect(rows).toHaveLength(2);
});

test("render the name and email of each user", () => {
  const { users } = renderComponent();
  //   const users = [
  //     { name: "Guru", email: "gurur@gmail.com" },
  //     { name: "Sindhiya", email: "sindhya@gmail.com" },
  //   ];

  //   render(<UserList users={users} />);

  //   screen.logTestingPlaygroundURL();

  for (let user of users) {
    const name = screen.getByRole("cell", { name: user.name });
    const email = screen.getByRole("cell", { name: user.email });

    expect(name).toBeInTheDocument();
    expect(email).toBeInTheDocument();
  }
});
