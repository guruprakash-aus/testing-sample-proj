import { render, screen } from "@testing-library/react";
import user from "@testing-library/user-event";
import UserForm from "./UserForm";

test("it shows two inputs and a button", () => {
  // 1. render the component
  render(<UserForm />);

  // 2. Manipulate the component or find an element in it
  // find elements that are rendered in the component via query functions
  const inputs = screen.getAllByRole("textbox");
  const button = screen.getByRole("button");

  // 3. Assertion - make sure the component is doing what we expect it to do.
  expect(inputs).toHaveLength(2);
  expect(button).toBeInTheDocument();
});

test("it calls onUserAdd when the form is submitted", () => {
  // Not the best implementation
  //   const argList = [];
  //   const callBack = (...args) => {
  //     argList.push(args);
  //   };

  // Best way to implement (Mock Function)
  const mock = jest.fn();

  // 1. Try to render my component
  //   render(<UserForm onUserAdd={callBack} />);
  render(<UserForm onUserAdd={mock} />);

  // 2. Find the two inputs
  //   const [nameInput, emailInput] = screen.getAllByRole("textbox");
  const nameInput = screen.getByRole("textbox", {
    name: /name/i,
  });

  const emailInput = screen.getByRole("textbox", {
    name: /email/i,
  });

  // 3. Simulate typing in Name
  user.click(nameInput);
  user.keyboard("Guru");

  // 4. Simulate typing in a Email
  user.click(emailInput);
  user.keyboard("gurur@gmail.com");

  // 5. Find the button
  const button = screen.getByRole("button");

  // 6. Simulate Clicking the button
  user.click(button);

  // 7. Assertion to make sure 'onUserAdd' gets called with email/name
  //   expect(argList).toHaveLength(1);
  //   expect(argList[0][0]).toEqual({ name: "Guru", email: "gurur@gmail.com" });
  expect(mock).toHaveBeenCalled();
  expect(mock).toHaveBeenCalledWith({ name: "Guru", email: "gurur@gmail.com" });
});

test("empties the two inputs when form is submitted", () => {
  render(<UserForm onUserAdd={() => {}} />);

  const nameInput = screen.getByRole("textbox", { name: /name/i });
  const emailInput = screen.getByRole("textbox", { name: /email/i });
  const button = screen.getByRole("button");

  user.click(nameInput);
  user.keyboard("Guru");
  user.click(emailInput);
  user.keyboard("gurur@gmail.com");

  user.click(button);

  expect(nameInput).toHaveValue("");
  expect(emailInput).toHaveValue("");
});
