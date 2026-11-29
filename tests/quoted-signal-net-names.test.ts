import { expect, test } from "bun:test"
import { extractPadsBoardGeometry, parsePadsAscii } from "../lib"

test("unquotes spaced *SIGNAL* net names on routes and placed pads", () => {
  const sourceText = [
    "!PADS-POWERPCB-V9.5-MILS! DESIGN DATABASE ASCII FILE 1.0",
    "*PCB*",
    "MAXIMUMLAYER 2",
    "*PARTDECAL*",
    "D1 I 0 0 0 0 0 0 0",
    "T0 0 0 0 1",
    "PAD 0 3",
    "-2 20 R 0 N",
    "-1 0 R",
    "0 0 R",
    "*PARTTYPE*",
    "PT1 D1 I UND 0 0 0 0 Y",
    "*PART*",
    "U1 PT1 0 0 0 U N 0 -1 0 -1 0",
    "U2 PT1 100 0 0 U N 0 -1 0 -1 0",
    "*ROUTE*",
    '*SIGNAL* "NET WITH SPACES"',
    '"U1.1" "U2.1"',
    "0 0 1 10 0",
    "100 0 65 10 0",
    "*END*",
    "",
  ].join("\n")

  const geometry = extractPadsBoardGeometry(parsePadsAscii(sourceText))

  expect(geometry.paths[0]?.netName).toBe("NET WITH SPACES")
  expect(geometry.pads.map((pad) => pad.netName)).toEqual([
    "NET WITH SPACES",
    "NET WITH SPACES",
  ])
})
