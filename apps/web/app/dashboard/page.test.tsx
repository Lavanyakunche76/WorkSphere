import {describe,it,expect} from "vitest";
import {render,screen} from "@testing-library/react";
import "@testing-library/jest-dom";
function Sample(){return <main><h1>WorkSphere overview</h1><label>Project name<input aria-label="Project name"/></label></main>}
describe("basic accessible workspace UI",()=>{it("renders a labelled project field",()=>{render(<Sample/>);expect(screen.getByRole("heading",{name:"WorkSphere overview"})).toBeInTheDocument();expect(screen.getByLabelText("Project name")).toBeInTheDocument();});});
