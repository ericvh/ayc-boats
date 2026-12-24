# Austin Yacht Club boats

The boats that race at Austin Yacht Club on Lake Travis, as models for the [sailing simulator](https://github.com/ericvh/boats):
40 of them, one design fleets, handicap boats from recent results, multihulls and dinghies. They work in the
web version and can be built into the Vision Pro app.

![Every boat, sailing in 12 knots](docs/fleet.jpg)

Every model is made by code. There is no builder's artwork, drawing or 3D file here, and the club and the builders have no part in it.

## Sailing them

**On the web.** Open the simulator or the walkthrough, open Settings, and under *Boats from git* paste

    github.com/ericvh/ayc-boats

for the whole fleet, or `github.com/ericvh/ayc-boats#j24` for one boat. They are kept in that browser; *Update all* fetches them again.

**In the Vision Pro app.** Keep this repository beside the simulator's (`boats` and `ayc-boats` in one folder). Its export and
bundle tools then take these boats too: see `native/visionos/README.md` there.

## The boats

Speeds are the simulator's own, in 12 knots of true wind on flat water: at 60 degrees to the wind, and the best at any angle with the sails modelled.

**Keelboats**

| Boat | id | Length | Speed at 60° | Best speed |
|---|---|---|---|---|
| J/24 | `j24` | 7.3 m | 6.2 kn | 6.4 kn |
| J/22 | `j22` | 6.9 m | 6.0 kn | 6.1 kn |
| Pearson 26 | `pearson26` | 8.0 m | 5.9 kn | 6.1 kn |
| Pearson 27 | `pearson27` | 8.2 m | 6.0 kn | 6.1 kn |
| Ensign | `ensign` | 6.9 m | 5.0 kn | 5.3 kn |
| South Coast 21 | `southcoast21` | 6.5 m | 4.9 kn | 5.1 kn |
| Catalina 22 | `catalina22` | 6.5 m | 5.8 kn | 5.9 kn |
| Catalina 27 | `catalina27` | 8.2 m | 5.8 kn | 6.0 kn |
| Capri 25 | `capri25` | 7.5 m | 6.0 kn | 6.2 kn |
| 11:Metre One Design | `elevenmetre` | 10.3 m | 7.4 kn | 8.0 kn |
| J/29 | `j29` | 9.0 m | 6.7 kn | 6.9 kn |
| Catalina 30 | `catalina30` | 9.1 m | 6.1 kn | 6.2 kn |
| Hunter 30 | `hunter30` | 9.3 m | 6.3 kn | 6.4 kn |
| Islander Bahama 30 | `bahama30` | 9.1 m | 6.2 kn | 6.3 kn |
| Catalina 320 | `catalina320` | 9.9 m | 6.5 kn | 6.6 kn |
| Beneteau First 36s7 | `first36s7` | 10.9 m | 7.0 kn | 7.1 kn |
| Beneteau First 36.7 | `first367` | 10.9 m | 7.0 kn | 7.2 kn |
| Beneteau Oceanis 38 | `oceanis38` | 11.5 m | 7.1 kn | 7.2 kn |
| Beneteau Oceanis 40.1 | `oceanis401` | 12.0 m | 7.5 kn | 7.6 kn |
| West Wight Potter 15 | `potter15` | 4.6 m | 4.1 kn | 4.2 kn |
| Catalina 25 | `catalina25` | 7.6 m | 5.7 kn | 6.1 kn |
| J/80 | `j80` | 8.0 m | 6.4 kn | 7.2 kn |

**Trimarans**

| Boat | id | Length | Speed at 60° | Best speed |
|---|---|---|---|---|
| Diam 24 | `diam24` | 7.3 m | 9.6 kn | 12.5 kn |
| Corsair F-28R | `f28r` | 8.7 m | 9.2 kn | 11.4 kn |
| Corsair Sprint 750 Mk2 | `sprint750` | 7.4 m | 8.7 kn | 10.7 kn |
| Corsair F-27 | `f27` | 8.3 m | 8.3 kn | 9.5 kn |
| Corsair 31 (F-31 1D) | `corsair31` | 9.4 m | 9.8 kn | 11.0 kn |
| Weta 4.4 | `weta` | 4.4 m | 7.8 kn | 9.2 kn |

**Beach catamarans**

| Boat | id | Length | Speed at 60° | Best speed |
|---|---|---|---|---|
| Nacra 5.5 (sloop) | `nacra55` | 5.5 m | 8.7 kn | 9.4 kn |
| Nacra 5.7 | `nacra57` | 5.6 m | 8.0 kn | 8.8 kn |
| Nacra 6.0 | `nacra60` | 6.1 m | 8.8 kn | 10.8 kn |
| Prindle 19 | `prindle19` | 5.9 m | 9.1 kn | 10.0 kn |
| Goodall C2 | `c2` | 5.5 m | 8.7 kn | 10.2 kn |

**Dinghies**

| Boat | id | Length | Speed at 60° | Best speed |
|---|---|---|---|---|
| Laser (ILCA 7) | `laser` | 4.2 m | 5.4 kn | 5.8 kn |
| Sunfish | `sunfish` | 4.2 m | 5.4 kn | 5.7 kn |
| Club FJ | `fj` | 4.0 m | 5.5 kn | 5.7 kn |
| Optimist | `opti` | 2.3 m | 3.4 kn | 3.4 kn |
| Club 420 | `c420` | 4.2 m | 5.7 kn | 5.9 kn |
| Vanguard 15 | `v15` | 4.7 m | 6.3 kn | 6.7 kn |
| Melges 15 | `melges15` | 4.5 m | 6.2 kn | 7.4 kn |

### Where a choice was made

- **Diam 24** is what the results call the "Dia" trimarans.
- **11:Metre One Design** is the club's 11 metre: a production class by Ron Holland, not a custom boat.
- **Beneteau Oceanis 38**: the results say only "Beneteau 38".
- **J/29**: the masthead version with the outboard rudder. The results do not say which theirs is.
- **Hunter 30**: the first one, from the 1970s. The results do not give the year.
- **Islander Bahama 30**: the fin keel, with a wheel. She is traced from the builder's profile and plan; the Islander 30 and 30 Mk II are other boats.
- **Nacra 5.5**: sailed as a sloop. Some at the club sail with the mainsail alone.
- **"Beneteau 28"** in the results is not modelled, because it is not clear which boat it is.

## Handicaps

Races between boats of different kinds are scored on corrected time in the simulator, from the `phrf` in each `boat.js` (`sailing.js` for the
boats copied from there). `src` says where it is from:

- **Keelboats, the F-27 and the Corsair 31**: Austin Yacht Club's own ratings, from its [list of 2018](https://austinyachtclub.net/wp-content/uploads/PHRF_Ratings_2018-active.pdf)
  and the later lists linked from its [handicap page](https://austinyachtclub.net/handicap-rating-information/). Where the club has several for a class, a common one is used.
  The Oceanis 38's 168 is marked provisional there and looks slow for her (the larger Oceanis 40.1 has 111).
- **F-28R and Sprint 750**: the [Corsair ratings sheet](https://www.regattanetwork.com/clubmgmt/regatta_uploads/11954/SBMRRatingsandAdjustments.pdf). The club's own lists have 15 for an F-28R, and 24 and 36 for two Sprint 750s.
- **Beach cats, dinghies, the Weta and the Potter 15** are not normally rated under PHRF. Theirs come from US Sailing's Portsmouth numbers
  ([2017](https://www.ussailing.org/wp-content/uploads/2018/01/2017-Portsmouth-Precalculated-Classes.pdf), [2021 update](https://www.regattanetwork.com/clubmgmt/regatta_uploads/25171/DIYRAPortsmouthNumberDPNUpdate.pdf))
  by the relation in its handbook, PHRF = 6 × D-PN − 330, and are marked `est`. The Optimist and the Potter lie beyond the end of the handbook's table.
- **Diam 24 and Melges 15**: no number was found, so the simulator rates them from their polars.

## How true they are

Lengths, beams, drafts, weights and rigs are published ones: builders' and class associations' figures, ORC certificates and the usual
sailboat databases. Hull sections, freeboards, layouts below and where things stand on deck are estimates, drawn to look and float right.
The comment at the top of each `boat.js` says which is which. The Catalina 25, J/80 and Melges 15 came from the simulator's
repository, and have a `NOTES.md` each.

Three of the boats have published speeds to compare with. Against ORC's tables, from 6 to 20 knots of wind, the J/24 is 3.9% off on average,
the J/22 4.3% and the 11:Metre 4.6% (`node tests/sail.mjs j24 j22 elevenmetre`). The speeds of the rest follow from the same physics and
their dimensions, and are not checked against anything. The multihulls' are the least certain.

## Changing one, or adding one

`boats/<id>/boat.js` holds all there is to say about a boat: her dimensions, sails, keel, deck, cabin and colours. `lib/` turns it into the
model and into the specification the physics sails on. What only she has (a fitting or a shape no other boat shares) goes in a `detail.js` beside it,
which exports `extra(K, C, ctx)` and is run after the rest is built. The keys a `boat.js` may carry are listed at the top of the `lib/` file that reads them:
`deck.js` and `fittings.js` (deck, cockpit, cabin trunk and deck gear), `cabin.js` (below), `rig.js` (mast, boom and rigging), `hull.js` and
`foils.js` (hull, paint, keel and rudder), `dinghy.js` (a dinghy's cockpit and gear), `cat.js` (a beach cat), `trimaran.js` (floats, beams and nets).
Each boat's header says which of her facts are published and which are estimated. `node tests/view.mjs sim:mono26 /tmp/views` draws one of the simulator's own
boats the same way, to compare with, and `node tests/specsum.mjs` shows whether a change has touched what the physics sails a boat on. To add a boat:

1. Copy the `boat.js` of the boat most like her to `boats/<id>/`, change it, and add her id to `tests/order.json`.
2. `node tests/index.mjs` writes her `index.js` and `sailing.js`, and `fleet.json`.
3. `node tests/view.mjs <id> /tmp/views` draws her from all sides (it needs Playwright).
4. In the simulator's repository: `tests/run.sh make-polars.js ../ayc-boats/boats/<id> > /tmp/p.js && mv /tmp/p.js ../ayc-boats/boats/<id>/polars.js`.
   Do it again whenever her dimensions, sails or weight change.
5. `node tests/check.mjs` before a push.

The tools take the simulator's repository to be at `../boats`; set `SIM` if it is elsewhere.
