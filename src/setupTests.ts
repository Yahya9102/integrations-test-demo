import {beforeAll, afterAll, afterEach} from "vitest";
import {server} from "./mocks/server";
import "@testing-library/jest-dom/vitest";


// innan alla tester ska vi starta msw server

beforeAll(() => server.listen())


// Nollställ alla ändringar mellan varje test
afterEach(() => server.resetHandlers())


// Stäng när servern när alla tester är klara
afterAll(() => server.close())