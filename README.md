# eSIM activation prototype

An interactive, responsive prototype of a Telenet-style **eSIM activation** journey, built from a Figma design challenge using **plain HTML, CSS and JavaScript** — no framework, no build step.

## Live demo

👉 https://citizen-k-code.github.io/esim-trial/

## Flow

1. **Configure subscription** — choose eSIM or a physical (plastic) SIM card.
2. **eSIM confirmation dialog** — confirm your device supports eSIM, or get help.
3. **Device / EID check** — instructions to find the EID code (`*#06#`) with an example.
4. **Order overview** — review subscription lines and totals.
5. **Thank you** — next steps, with a mock "eSIM instellen" QR flow.

## Run locally

Just open `index.html` in any browser — no server required.

## Structure

```
├── index.html      # all steps + dialogs as sections, one visible at a time
├── css/styles.css  # design tokens (from Figma) + components + responsive rules
└── js/app.js       # vanilla step router, state and dialog control
```

## Notes

Prototype only — no real network, payment or eSIM provisioning. Prices, numbers, the QR code and links are static mocks. Copy is in Dutch to match the source design.
