import MockAdapter from "axios-mock-adapter";
import client from "./client";
import { DOCTORS, CATEGORIES, USER, APPOINTMENTS, MESSAGES, NOTIFICATIONS } from "./data";

const mock = new MockAdapter(client, { delayResponse: 800 });

mock.onGet("/doctors").reply(200, { data: DOCTORS });
mock.onGet("/categories").reply(200, { data: CATEGORIES });
mock.onGet("/user").reply(200, { data: USER });
mock.onGet("/appointments").reply(200, { data: APPOINTMENTS });
mock.onGet("/messages").reply(200, { data: MESSAGES });
mock.onGet("/notifications").reply(200, { data: NOTIFICATIONS });
