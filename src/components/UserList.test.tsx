import {render, screen} from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { UserList } from "./UserList"

import {http, HttpResponse} from "msw";
import { server } from "../mocks/server";




describe("Userlist - integration med REST API via MSW", () => {
    it("Hämta och visa användare från API", async () => {
        render(<UserList/>)

        // första steget
        expect(screen.getByText(/Laddar användare.../i),).toBeInTheDocument()


        // Vänta tills en av username syns from MSW fake api

        expect(
            await screen.findByText("Sara"),
        ).toBeInTheDocument();
        expect(screen.getByText("Yahya")).toBeInTheDocument()
 
    });


    it("Visar felmeddelande om servern svarar med 500", async () => {

        server.use(
            http.get("/api/users", () => 
                HttpResponse.json(
                    {message: "Serverfel"},
                    {status: 500}

                ),
            ),
        );

        render(<UserList/>)

        const alert = await screen.findByRole("alert")
        expect(alert).toHaveTextContent("Kunde inte hämta användare")

    });
})