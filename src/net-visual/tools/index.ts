import { lazy, type ComponentType, type LazyExoticComponent } from "react"

export interface ToolInfo {
  /** Hash route and share-link prefix. */
  id: string
  title: string
  /** One plain line for the list of tools. */
  summary: string
  /** The tool's opening sentence: what it shows, in words the page has not yet had to explain. The tool opens on a finished run, so it does not say "Press Play". */
  lead: string
  /** The depth layers the tool reaches, in order. */
  layers: string[]
  Component: LazyExoticComponent<ComponentType>
}

export const TOOLS: ToolInfo[] = [
  {
    id: "rdt",
    title: "Reliable data transfer",
    summary:
      "How a sender gets every message across a link that loses, delays and reorders them: stop-and-wait, Go-Back-N and Selective Repeat.",
    lead: "A sender gets every message to a receiver over a link that loses some, by noticing what went missing and sending it again.",
    layers: ["intuition", "mechanics", "analysis", "frontier", "internals"],
    Component: lazy(() => import("./rdt/RdtTool").then((m) => ({ default: m.RdtTool }))),
  },
  {
    id: "tcp",
    title: "TCP congestion control",
    summary: "How a TCP sender finds out how fast it may send, by speeding up until packets are lost: Tahoe, Reno, NewReno and CUBIC.",
    lead: "A TCP sender finds out how fast it may send: it sends more and more until packets are lost, then backs off, again and again.",
    layers: ["intuition", "mechanics", "analysis", "frontier", "internals"],
    Component: lazy(() => import("./tcp/TcpTool").then((m) => ({ default: m.TcpTool }))),
  },
  {
    id: "routing",
    title: "Routing: distance vector and link state",
    summary: "How routers that each know only their own links agree on the cheapest paths: distance vector and link state.",
    lead: "Routers that each know only their own links find the cheapest path to every other router, by distance vector (telling neighbours their costs) or link state (sharing the whole map).",
    layers: ["intuition", "mechanics", "analysis", "frontier", "internals"],
    Component: lazy(() => import("./routing/RoutingTool").then((m) => ({ default: m.RoutingTool }))),
  },
  {
    id: "queue",
    title: "Queueing and delay",
    summary: "Where a packet's time goes at a router, why waiting in line grows so fast with load, and how routers decide who goes next.",
    lead: "Packets cross one router, and their time goes four places: being checked, waiting in line, being put onto the wire, and travelling along it.",
    layers: ["intuition", "mechanics", "analysis", "frontier", "internals"],
    Component: lazy(() => import("./queue/QueueTool").then((m) => ({ default: m.QueueTool }))),
  },
  {
    id: "link",
    title: "Link layer and wireless",
    summary:
      "How many stations share one cable or radio channel, what happens when two talk at once, and how switches learn where hosts are.",
    lead: "Several computers share one cable or radio channel, and a frame (one message) is lost when another is sent over it.",
    layers: ["intuition", "mechanics", "analysis", "frontier", "internals"],
    Component: lazy(() => import("./link/LinkTool").then((m) => ({ default: m.LinkTool }))),
  },
  {
    id: "web",
    title: "Naming and the web",
    summary: "How a computer turns a name such as www.example.com into an address, and how a web page then arrives over HTTP.",
    lead: "A laptop and a phone look up the address behind a web site's name, and a remembered answer makes the next lookup faster.",
    layers: ["intuition", "mechanics", "analysis", "frontier", "internals"],
    Component: lazy(() => import("./web/WebTool").then((m) => ({ default: m.WebTool }))),
  },
]
