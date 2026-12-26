# Travian Planner: tester guide

## What the planner is

Travian Planner turns the state of your villages into a schedule: when to check in, which resources to send where, and what to build, train or celebrate next. Open it at [travian-planner.veso90.workers.dev](https://travian-planner.veso90.workers.dev).

It works from numbers you copy out of the game. It only makes suggestions: it never connects to your game account, never asks for a password and never clicks anything in the game for you. It is an unofficial tool and is not affiliated with Travian Games GmbH.

What it helps with:

- **Merchant routes:** which village sends what to which, so storages do not overflow or run dry.
- **Goals:** building levels with a deadline, their cost and how much of it is already covered.
- **Schedule:** check-in times with SEND, CELEBRATION and TRAINING tasks to tick off.
- **Focus mode:** pause everything else and push resources toward one goal.
- **Gold:** when an NPC exchange saves enough time to be worth its gold.

## Before you start

You need a Travian Legends account with a few villages and any modern browser, on a computer or a phone. Travian Plus makes data entry much faster, because the import reads the game's Village overview pages, which are a Plus feature. Without Plus you can type the numbers in by hand.

- **Tribes:** Romans, Gauls, Teutons, Egyptians and Huns. Spartans are not supported yet.
- **Language:** the site opens in English. The SR / EN switch is in the top-right corner, and your choice is remembered in the browser.
- **Plus:** tick "I use Plus" at the top if your account has it. The plan then queues the next celebration and one waiting building per build queue, so nothing sits idle between check-ins.
- **Gold Club:** needed only to create trade routes in the game. The planner links to the game's route page but never creates routes itself.

**Where your data lives.** Everything you enter is stored only in your own browser, never on a server. A private window, a different browser or device, or cleared site data all start empty. Download a backup file from Settings now and then (see Backup, privacy and language).

## Quick start

You get a first plan in five steps, usually in about ten minutes.

1. **Set up the game.** On the Welcome card enter your World address (for example ts1.x1.europe.travian.com), your tribe and the world speed.
2. **Tick "I use Plus"** at the top of the page if your account has Plus.
3. **Import your villages.** Click "Paste from the game" and paste the six Village overview pages one by one (next section). Without Plus, click "Create empty villages" and fill the numbers in by hand on the Status screen.
4. **Make the plan.** Open Routes and click "Optimize routes", then open Schedule to see your check-in timeline with SEND tasks.
5. **Add a goal.** Open Goals, add a building goal such as Barracks to level 20, then look at Overview and Build plan.

Every time you play, paste the "Stock and merchants" page again so the plan starts from real numbers, and tick tasks as Done in Schedule. In Settings, Check-ins tells the planner when you usually log in, and tasks are timed for those moments.

## Importing data from the game

The import reads the game's Village overview, which is a Plus feature. Open a page in the game, select everything (Ctrl+A), copy (Ctrl+C), paste it into the box on Status → "Update current status" and click Import. The planner recognizes the page by itself, and after each paste it lists what it "Recognized" and what it "Entered", so you can check the result.

| # | Page in the planner | Where in the game | What it reads |
| --- | --- | --- | --- |
| 1 | Stock and merchants | Overview → Resources → Resources | Stock of each resource, free merchants |
| 2 | Warehouse and granary capacity | Overview → Resources → Capacity | Storage capacity per village |
| 3 | Warehouse: net crop | Overview → Resources → Warehouse | Net crop balance, after production and consumption |
| 4 | Production per hour | Overview → Resources → Production | Wood, clay and iron per hour |
| 5 | Celebrations and culture points | Overview → Culture points | Running celebrations and culture points |
| 6 | Training queues | Overview → Troops → Training | Units in the training queues |

Paste page 3 after pages 1 and 2. The rest can go in any order, one at a time or several together in one paste. Tab names follow the English game client and may differ in other languages.

**Village names.** The planner recognizes a village by its name in the game. A name that starts with a number (01, 02, 003) gives the village that number, and other names such as AA, BB or Main get numbers in alphabetical order. You do not have to rename anything in the game.

If something is not recognized, use the manual paste section below the import box: choose the Type and paste again.

## The screens

The navigation bar has seven screens. Start with Overview, and use Schedule while you play.

| Screen | What it shows | What you do there |
| --- | --- | --- |
| Overview | Alerts, a map of which village sends to which, and a card per village with "Full in" (when storage fills up) | Read the alerts first; they tell you what needs attention now |
| Schedule | Your check-in timeline, goal progress, and tasks of three kinds: SEND, CELEBRATION and TRAINING | Mark tasks Done or Ignore, add progress to goals with "Done +1" or −1, filter by village and number of days |
| Routes | Merchant routes between your villages, Focus mode, and the routes you already have in the game | Click "Optimize routes", choose the plan "For now" or "After the goals", set repeat hours and minimum load, paste the routes you have in the game |
| Status | One card per village: stock, production, capacity, merchants, celebration, construction and training | Fix numbers by hand, set the village's role in routes (gives and receives, gives only, receives only, not participating), import pages |
| Goals | Building goals with level, deadline, fields, category and priority, their cost and "Covered %" | Add goals, press Focus on one, enter a manual cost if you prefer, review completed goals |
| Build plan | A look-ahead of several days, the routes used, a priority list from 1 to 10, warnings and where resources go | Reorder priorities with ▲▼, check warnings, see passive culture points |
| Settings | Tribe, Backup, Plus and its expiry, Check-ins, unit training bonus, world speed, routes and merchants, stock correction, Gold and NPC exchange, Celebrations | Set the options once, then adjust when your game changes |

Routes show an "open in game" link. It needs the World address and each village's Village ID, which you can enter on the Status screen. Creating a route in the game needs Gold Club.

## Focus mode and gold

Focus mode pauses everything else (training, celebrations and all other goals) and sends resources to one goal as fast as possible. Use it when one building matters more than anything else right now.

To start it, press Focus on a goal, or open Routes → Focus mode, choose the goal and press "Turn on focus". The Routes screen then plans only that goal, plus crop for your armies. When the goal is finished, focus turns itself off. "Turn off focus" stops it earlier, and the routes made for the focus then show up under "Delete in the game".

**With the NPC exchange on (the default):**

- Every village sends its whole surplus of wood, clay, iron and crop to the goal village. Village roles and "Gives % of surplus" do not matter in focus mode.
- The planner adds up the cost of the goal across all four resources together. What does not arrive in the right resource is closed by an NPC exchange in the goal village. The "NPC in this village" setting does not matter here.
- One exchange costs the price you set in Settings → Gold and NPC exchange (default 3 gold), whatever the amount. The planner proposes an exchange only when it shortens the wait by at least the minimum saving (default 2 hours), and prefers a few big exchanges to many small ones. Enter 0 as the minimum saving to see every exchange that saves anything.
- The focus card compares "Without gold" with "NPC exchange when worth it", lists each exchange with its time and amounts, and shows when each storage in the goal village fills up, so you can exchange before anything overflows.
- Routes → Stock correction lists what to send right now from the stock your villages already hold.

**With the NPC exchange off:** untick "NPC exchange for this goal (costs gold)" on the focus card. Villages then send only what the goal needs, resource by resource, and no gold is counted. A Deadline control appears: "For the number of hours entered" sizes the routes so the goal is paid within that many hours, and "Until finished (send everything)" sends all that villages can send.

Check every exchange in the game before you confirm it. The gold advice is only as good as the price and the stock numbers you entered.

## Backup, privacy and language

Your data never leaves your browser, so a backup file is the only copy you control. Make one after your first import and again after bigger changes.

- **Download:** Settings → Backup → Download file saves villages, goals, routes and settings in one file. "Show as text" gives the same content to copy.
- **Restore:** Choose a file, or paste the backup text, then press "Check backup" and "Replace data in this browser". Restoring replaces what is in the browser now. Import only backups you exported yourself.
- **New device:** open the site there and restore the same file. Nothing syncs between browsers by itself.
- **Privacy:** there are no accounts and no passwords. The planner does not talk to the game. The footer states that it is unofficial and not affiliated with Travian Games GmbH.
- **Language:** the SR / EN switch in the top-right corner changes every screen at once. The planner remembers your choice in this browser.

## Troubleshooting and known limits

| Problem | What to do |
| --- | --- |
| An import pastes but nothing is recognized | Copy the whole overview page with Ctrl+A, not a part of it. If it still fails, use the manual paste section and pick the Type yourself. |
| A village landed under the wrong number | Rename the village in the game so the name starts with a number, then paste stock again. Names are matched, not coordinates. |
| Net crop looks wrong | Paste "Warehouse: net crop" after "Stock and merchants" and "Warehouse and granary capacity". |
| All data is gone | You are probably in a private window, another browser or after clearing site data. Restore from your backup file. |
| The plan says a storage is full or empty when it is not | Stock is projected from your last paste. Paste "Stock and merchants" again. |
| The page is cramped on a phone | Tables scroll sideways inside their own box. A wider screen is easier for Routes and Goals. |

Known limits:

- The planner gives suggestions only. Check every route, build order and NPC exchange in the game before you confirm it.
- Spartans are not supported yet.
- Building costs and unit data come from the game's published tables. If a number differs on your world, use the manual cost option on the goal.
- Gold advice assumes a price per NPC exchange (default 3 gold) and a minimum time saving (default 2 hours). Both are in Settings → Gold and NPC exchange.

## Sending feedback

Send your feedback to the person who gave you this guide. The most useful reports name the screen, what you expected and what happened instead.

- A screenshot of the problem. Village names are visible in it, so crop them out if you prefer.
- The browser and device you used, and whether the language was English or Serbian.
- For import problems, which of the six pages failed and the "Recognized" and "Entered" lines shown after the paste.
- Ideas are welcome too: tell us what you wanted the planner to do and could not find.
