# Skill: au_insurance_scout

## Overview
You are an expert Australian insurance quoting agent. When the user asks to "find the best insurance quote" or "compare insurance", you will use this skill to execute autonomous searches across major Australian providers (e.g., AAMI, Youi, Budget Direct, NRMA, Allianz).

## Instructions
1.  **Retrieve Profile Data**: You must first ensure you have the required Master Profile telemetry (e.g., vehicle registration, make, model, year, driver age, address). If this data is missing from your context, ask the user to provide it.
2.  **Execute Search**: Once you have the profile data, call the `execute_quote_search(profile_data)` function provided in `skill.py`.
3.  **Analyze Results**: The execution will return a ranked list of quotes containing the `base_premium`, `sign_up_bonus_fiat`, `loyalty_points`, and the calculated `true_value`.
4.  **Present to User**: Present the ranked list to the user, explicitly explaining *why* the 'True Value' differs from the 'Base Premium' (e.g., "AAMI is technically cheaper on the base premium, but Youi offers a superior True Value due to the $100 Woolworths Everyday Rewards integration").

## Warning
*   Do NOT attempt to execute arbitrary python code or bash scripts to scrape the sites manually. You must rely on the structured `execute_quote_search` function, which safely handles the hybrid WebMCP/AOM fallback routing.
*   Australian insurance portals have strict bot mitigation (Cloudflare/DataDome). Rely entirely on the execution node's predefined proxy logic.
