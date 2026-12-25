# First Boot pacing report

An automated player played 24 whole games, from the first morning to the ending, as each of three imagined people:

| Player | Speed | Mistakes |
|---|---|---|
| Quick | Knows the game | Loses a star on 8% of jobs |
| Average | 1.6 times slower | Loses a star on 22%, sometimes buys the wrong part |
| New | 2.6 times slower | Loses a star on 40%, often buys the wrong part |

**How far to trust this:** the rules, prices and jobs are the real ones. How long each move takes a person is my estimate. Read the results as a guide to the shape of the game, not as exact times. It cannot say whether the game is fun.

## What was wrong

| Problem | Evidence |
|---|---|
| Money never mattered | Nobody came close to running out. An average shop held about $13,000 on day 20 with nothing left to buy, and rent was $100 a week |
| Levels flew by | Close to one a day for the first week, so new parts and jobs arrived faster than anyone could enjoy them |
| Visitors gave up | 14 a game for an average player and 24 for a new one. Most left because the shelf was full, and it cost reputation all the same |

## What changed

- **Levels** need more experience from level 3 up. The top level now takes 7,000, not 3,900.
- **Reputation:** "Trusted" and the ranks above it are further away. "Best in the city" needs 140, not 85.
- **Rent** grows with the shop, from $100 a week at level 1 to $1,100 at level 10.
- **The grandest fittings** cost more: oak floor $2,600, studio panels and display window $1,800, second bench $1,200, concrete floor $900.
- **Visitors** wait a third longer. If the shelf is full they write an email instead, with no harm done.

## Before and after

| Middle game of 24 | Quick, before | Quick, now | Average, before | Average, now | New, before | New, now |
|---|---|---|---|---|---|---|
| Level 5 on day | 4 | 5 | 4 | 6 | 6 | 7 |
| Level 10 on day | 10 | 16 | 14 | 21 | 19 | 31 |
| Ending on day | 17 | 22 | 24 | 31 | 36 | 49 |
| Hours to the ending | 1.7 | 2.3 | 3.0 | 4.0 | 5.2 | 7.0 |
| Cash on day 12 | $9,936 | $3,648 | $4,029 | $2,710 | $1,513 | $1,588 |
| Cash on day 20 | over by then | $16,087 | $12,927 | $6,432 | $5,828 | $2,035 |
| Visitors lost in a game | 6.3 | 0.6 | 13.9 | 1.8 | 23.5 | 8.9 |

Every simulated game reached the ending, before and after.

## Second round: special days, the shop next door and a gentler start

- **Special days** come about one day in three from day 4: heatwave, storm, power cut, sale, market day, and a school with five PCs.
- **The shop next door** costs $12,000 at level 7 and adds $400 a week to the rent. It gives four more display places and room for two more jobs.
- **The first four days** bring one visitor each, who waits longer. Visitors on other days now wait 150 minutes, up from 120.
- **Customers' deposits** cannot be spent on the shop next door. In the first test, one average game sank to almost -$5,000 that way.

| Middle game of 24 | Quick | Average | New |
|---|---|---|---|
| Ending on day | 24 | 33 | 51 |
| Hours to the ending | 2.4 | 4.3 | 7.5 |
| Shop next door bought on day | 22 | 31 | 47 |
| Games that bought it before the ending | 16 | 18 | 20 |
| Lowest cash in the worst game | -$24 | $145 | -$69 |
| Visitors lost in a game | 0.3 | 1.8 | 6.5 |

Every simulated game still reached the ending.

## Still worth watching

1. **Quick players run out of work early.** They have nothing to do for about 40% of the first five days, slightly more than before, because fewer visitors come.
2. **New players still lose six or seven visitors a game** by being too busy to serve them.
3. **Level 2 comes on the first day** for everyone. That may be a good hook, or too soon. Only real players can say.

To run it again after changing prices or jobs, type `npm run pacing` in the game's folder.
