Target: https://appbeta.shipdesk.com
env: beta
Read test/psm12821-triggers/_rules.md first (ShipDesk Web beta is part of the same platform/API).
DATA: new ShipDesk online shipper qa12821.ship@softxpertdev.com, name "QA R12821Ship", password 12345678 (create it). For the guest shipment use sender email qa12821.guest@softxpertdev.com.
1. RetailAccountCreatedMail ("Welcome to ShipDesk!") — register a new ShipDesk online-shipper account (Personal) on https://appbeta.shipdesk.com with qa12821.ship@. If activation by email link is needed, report it (the orchestrator can read the link from the catch-all — stop and return the state).
2. RetailUserForgotPasswordMail ("Password Reset – ShipDesk") — on the ShipDesk login page use "Forgot password" for qa12821.ship@ (after it exists).
3. SubmitGuestShipmentMail ("Shipment Confirmation - ShipDesk") — find the guest shipment flow (ship without an account) on ShipDesk beta and submit one shipment with sender qa12821.guest@. Payment: beta is a test server; use only the sandbox test card 4111 1111 1111 1111 (exp 12/30, CVV 123) if a card is required. If it needs anything else (real card, real money, store approval) → BLOCKED with what you found. Choose the cheapest option.
Record UTC time, screen/button, request + HTTP status, errors[].uuid for each.
