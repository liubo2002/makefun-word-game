// Curated 5-letter target puzzles (with categories and wordplay clues) and valid guess dictionary.

export const TARGET_PUZZLES = [
  { word: 'EMBER', category: 'Fire & Light', clue: 'Faint campfire glow after flames die down' },
  { word: 'SPARK', category: 'Fire & Light', clue: 'Tiny bright flash that starts an engine or fire' },
  { word: 'FLINT', category: 'Stone & Craft', clue: 'Hard quartz struck with steel to light a camp' },
  { word: 'PRISM', category: 'Optics', clue: 'Glass wedge that splits daylight into a rainbow' },
  { word: 'FROST', category: 'Weather', clue: 'Crisp morning ice crystals lacing window glass' },
  { word: 'CRISP', category: 'Texture', clue: 'Fresh snap of cold autumn air or toasted bread' },
  { word: 'GLINT', category: 'Light', clue: 'Quick sharp flash off polished metal or water' },
  { word: 'BLOOM', category: 'Botany', clue: 'Spring opening of petals on an orchard branch' },
  { word: 'DRIFT', category: 'Motion', clue: 'Slow carry of snowbanks or boats in a current' },
  { word: 'SHARD', category: 'Craft', clue: 'Jagged curved fragment of broken pottery or glass' },
  { word: 'VAULT', category: 'Architecture', clue: 'Arched stone ceiling or locked bank chamber' },
  { word: 'WALTZ', category: 'Music & Dance', clue: 'Ballroom dance gliding in brisk three-quarter time' },
  { word: 'CHIME', category: 'Sound', clue: 'Clear ringing note from a porch bell in wind' },
  { word: 'FORGE', category: 'Craft', clue: 'Blacksmith hearth where glowing iron is shaped' },
  { word: 'GLEAM', category: 'Light', clue: 'Steady polished shine on freshly oiled wood' },
  { word: 'HOIST', category: 'Nautical', clue: 'Raise heavy cargo or sails with pulley ropes' },
  { word: 'LEDGE', category: 'Terrain', clue: 'Narrow flat rock shelf jutting from a cliff' },
  { word: 'MIRTH', category: 'Mood', clue: 'Bright unguarded laughter shared around a table' },
  { word: 'NOBLE', category: 'Character', clue: 'Honorable in conduct or unreactive in chemistry' },
  { word: 'ORBIT', category: 'Space', clue: 'Curved gravitational loop around a planet or star' },
  { word: 'PLUMB', category: 'Tools', clue: 'Weighted cord used to test true vertical line' },
  { word: 'QUEST', category: 'Story', clue: 'Long purposeful search across unfamiliar ground' },
  { word: 'RIDGE', category: 'Terrain', clue: 'Narrow crest linking two mountain peaks' },
  { word: 'SCENT', category: 'Senses', clue: 'Lingering trail of cedar, rain, or roasted coffee' },
  { word: 'THORN', category: 'Botany', clue: 'Sharp woody spike guarding a rose stem' },
  { word: 'VIGOR', category: 'Energy', clue: 'Healthy brisk strength in body or voice' },
  { word: 'WRIST', category: 'Anatomy', clue: 'Hinged joint where watchband meets hand' },
  { word: 'ZESTY', category: 'Flavor', clue: 'Bright citrus snap with lively spice' },
  { word: 'ANVIL', category: 'Craft', clue: 'Heavy horned iron block struck with a hammer' },
  { word: 'BRISK', category: 'Pace', clue: 'Lively chilly pace that wakes the lungs' },
  { word: 'CARGO', category: 'Transport', clue: 'Crated freight stowed inside a ship or plane' },
  { word: 'DELTA', category: 'Geography', clue: 'Fan of silt islands where a river meets sea' },
  { word: 'EPOCH', category: 'Time', clue: 'Distinct chapter marking history or geology' },
  { word: 'FJORD', category: 'Geography', clue: 'Steep glacier-carved inlet filled by deep sea' },
  { word: 'GRAIN', category: 'Harvest', clue: 'Harvested seed or fine pattern inside timber' },
  { word: 'HAVEN', category: 'Shelter', clue: 'Calm sheltered harbor out of rough weather' },
  { word: 'IVORY', category: 'Color & Material', clue: 'Warm creamy off-white of old piano keys' },
  { word: 'JOUST', category: 'History', clue: 'Mounted tilt with wooden lances in a tournament' },
  { word: 'KAYAK', category: 'Outdoors', clue: 'Narrow double-bladed boat built for rapids' },
  { word: 'LANES', category: 'Travel', clue: 'Painted tracks guiding traffic or lap swimmers' },
  { word: 'MANGO', category: 'Fruit', clue: 'Golden tropical stone fruit with sweet fiber' },
  { word: 'NERVE', category: 'Anatomy', clue: 'Fiber carrying signals or steady calm under pressure' },
  { word: 'OASIS', category: 'Geography', clue: 'Spring-fed palm grove ringed by desert dunes' },
  { word: 'PIXEL', category: 'Digital', clue: 'Single tiny lit square forming a screen image' },
  { word: 'QUILT', category: 'Craft', clue: 'Stitched patchwork blanket filled with warm batting' },
  { word: 'RAVEN', category: 'Wildlife', clue: 'Large glossy black corvid with a deep croak' },
  { word: 'SONAR', category: 'Tech', clue: 'Underwater echo ping used to map the seabed' },
  { word: 'TIDAL', category: 'Ocean', clue: 'Driven by the moon pulling coastal waters' },
  { word: 'ULCER', category: 'Medicine', clue: 'Raw sore lining a membrane or stomach wall' },
  { word: 'VIVID', category: 'Color', clue: 'Intensely bright and crisp in memory' },
  { word: 'WHIRL', category: 'Motion', clue: 'Fast spinning eddy of leaves or water' },
  { word: 'YACHT', category: 'Nautical', clue: 'Sleek sailing vessel built for racing or cruising' },
  { word: 'AMBER', category: 'Gem & Color', clue: 'Fossilized golden tree resin warm to the touch' },
  { word: 'BEVEL', category: 'Craft', clue: 'Slanted edge cut along mirror glass or wood' },
  { word: 'CEDAR', category: 'Botany', clue: 'Fragrant evergreen timber that repels moths' },
  { word: 'DUSKY', category: 'Light', clue: 'Dimly shadowed like twilight over hills' },
  { word: 'ELFIN', category: 'Style', clue: 'Small, delicate, and playfully mischievous' },
  { word: 'FERNS', category: 'Botany', clue: 'Feathery shade plants unfurling from fiddleheads' },
  { word: 'GAUZE', category: 'Fabric', clue: 'Sheer airy weave used for wraps or curtains' },
  { word: 'HERON', category: 'Wildlife', clue: 'Long-legged wading bird poised beside reeds' },
  { word: 'INPUT', category: 'Computing', clue: 'Data or keystrokes fed into a program' },
  { word: 'JAZZY', category: 'Style', clue: 'Syncopated, lively, and flamboyantly styled' },
  { word: 'KNACK', category: 'Skill', clue: 'Easy practiced gift for getting something right' },
  { word: 'LUNAR', category: 'Space', clue: 'Relating to phases and craters of the moon' },
  { word: 'MAPLE', category: 'Botany', clue: 'Broad-leaved tree tapped for sweet spring sap' },
  { word: 'NEXUS', category: 'Structure', clue: 'Central hub where intersecting paths meet' },
  { word: 'OLIVE', category: 'Food & Color', clue: 'Savory orchard fruit pressed for golden oil' },
  { word: 'PLUME', category: 'Nature', clue: 'Tall trailing feather or column of rising smoke' },
  { word: 'QUOTA', category: 'Measure', clue: 'Fixed share or target required within a period' },
  { word: 'RELIC', category: 'History', clue: 'Surviving artifact kept from an earlier age' },
  { word: 'SAUNA', category: 'Wellness', clue: 'Cedar steam room heated over hot stones' },
  { word: 'TEMPO', category: 'Music', clue: 'Steady pulse speed keeping players together' },
  { word: 'UNIFY', category: 'Action', clue: 'Join scattered pieces into one coherent whole' },
  { word: 'VERGE', category: 'Boundary', clue: 'Grass border or edge just before a change' },
  { word: 'WEAVE', category: 'Craft', clue: 'Lace warp and weft threads across a loom' },
  { word: 'XENON', category: 'Chemistry', clue: 'Heavy noble gas glowing bright blue in lamps' },
  { word: 'YEARN', category: 'Emotion', clue: 'Feel a deep quiet longing for distant home' },
  { word: 'ZEBRA', category: 'Wildlife', clue: 'Striped savanna runner built like a horse' },
  { word: 'ACORN', category: 'Botany', clue: 'Capped oak nut tucked beneath autumn leaves' },
  { word: 'BADGE', category: 'Symbol', clue: 'Woven patch or metal pin showing rank' },
  { word: 'CLASP', category: 'Hardware', clue: 'Spring latch holding necklace ends together' },
  { word: 'DROVE', category: 'Motion', clue: 'Steered a herd or car along a country road' },
  { word: 'EQUIP', category: 'Action', clue: 'Outfit a traveler with gear for the road' },
  { word: 'FABLE', category: 'Story', clue: 'Short moral tale told with talking animals' },
  { word: 'GLAZE', category: 'Kitchen & Craft', clue: 'Glossy sugar coat or fired ceramic sheen' },
  { word: 'HUMID', category: 'Weather', clue: 'Thick with warm moisture before summer rain' },
  { word: 'INDEX', category: 'Reference', clue: 'Back-of-book guide pointing to every topic' },
  { word: 'JOLLY', category: 'Mood', clue: 'Hearty and cheerful with an easy laugh' },
  { word: 'KNEAD', category: 'Baking', clue: 'Fold and press bread dough to build gluten' },
  { word: 'LOFTY', category: 'Height', clue: 'Rising high with airy rafters or ideals' },
  { word: 'MURAL', category: 'Art', clue: 'Large painting sweeping across an entire wall' },
  { word: 'NOTCH', category: 'Craft', clue: 'Small V-shaped nick carved as a marker' },
  { word: 'OPERA', category: 'Music', clue: 'Staged drama sung full-voice with orchestra' },
  { word: 'PEARL', category: 'Gem', clue: 'Iridescent sphere grown inside a sea shell' },
  { word: 'QUILL', category: 'Writing', clue: 'Hollow flight feather cut into an ink pen' },
  { word: 'ROAST', category: 'Kitchen', clue: 'Brown slowly in dry oven heat or banter sharply' },
  { word: 'SPIRE', category: 'Architecture', clue: 'Tapering steeple rising above a town skyline' },
  { word: 'TORCH', category: 'Light', clue: 'Hand-held flame lighting stone corridors' },
  { word: 'USHER', category: 'Role', clue: 'Guide guests to velvet rows with a small lamp' },
  { word: 'VALOR', category: 'Character', clue: 'Steady courage held in the face of danger' },
];

// Extensive common 5-letter English word bank for guesses + deterministic Echo Anchors.
const COMMON_FIVE_WORDS = `
ABOUT ABOVE ABUSE ACTOR ACUTE ADIEU ADMIT ADOPT ADULT AFTER AGAIN AGENT AGREE AHEAD
ALARM ALBUM ALERT ALIKE ALIVE ALLOW ALONE ALONG ALTER AMBER AMEND AMONG ANGER ANGLE
ANGRY APART APPLE APPLY ARENA ARGUE ARISE ARMOR AROMA ARRAY ARROW ASIDE ASSET AUDIO
AUDIT AVOID AWAKE AWARD AWARE BADGE BADLY BAKER BASES BASIC BASIS BEACH BEGAN BEGIN
BEGUN BEING BELOW BENCH BILLY BIRTH BLACK BLADE BLAME BLANK BLAST BLEED BLEND BLESS
BLIND BLINK BLOCK BLOOD BLOOM BLOWN BLUES BLUNT BOARD BOAST BONUS BOOST BOOTH BOUND
BRAIN BRAND BRAVE BREAD BREAK BREED BRICK BRIDE BRIEF BRING BROAD BROKE BROWN BRUSH
BUILD BUILT BUNCH BURST BUYER CABIN CABLE CALIF CAMEL CANAL CANDY CANON CARGO CARRY
CARVE CATCH CAUSE CEDAR CHAIN CHAIR CHALK CHAMP CHANT CHAOS CHARM CHART CHASE CHEAP
CHEAT CHECK CHEEK CHEER CHESS CHEST CHIEF CHILD CHILL CHINA CHOIR CHORD CHOSE CHUCK
CIVIL CLAIM CLASH CLASS CLEAN CLEAR CLERK CLICK CLIFF CLIMB CLING CLOCK CLOSE CLOTH
CLOUD CLOWN COACH COAST COULD COUNT COURT COVER CRACK CRAFT CRANE CRASH CRATE CRAWL
CRAZE CRAZY CREAM CREED CREEK CREEP CREST CRIME CRISP CROSS CROWD CROWN CRUDE CRUEL
CRUSH CRUST CURVE CYCLE DAILY DAIRY DANCE DATED DEALT DEATH DEBUT DELAY DELTA DENSE
DEPTH DERBY DETER DEVIL DIARY DIGIT DINER DIRTY DISCO DITCH DIVER DOUBT DOUGH DOZEN
DRAFT DRAIN DRAMA DRANK DRAWN DREAD DREAM DRESS DRIED DRIFT DRILL DRINK DRIVE DROIT
DROLL DRONE DROOL DROVE DROWN DRUMS DRUNK DRYER DULLY DUMMY DUMPS DUSTY DWARF DWELL
DYING EAGER EAGLE EARLY EARTH EASEL EATEN EATER EBONY EDGED EIGHT ELBOW ELDER ELECT
ELITE EMBER EMOTE EMPTY ENDED ENEMY ENJOY ENTER ENTRY EQUAL EQUIP ERASE ERODE ERROR
ERUPT ESSAY ETHIC EVADE EVENT EVERY EXACT EXALT EXCEL EXERT EXILE EXIST EXTRA FABLE
FACED FACET FACTS FAINT FAIRY FAITH FALSE FANCY FARCE FATAL FATTY FAULT FAVOR FEAST
FEIGN FEINT FENCE FERRY FETAL FETCH FEVER FIBER FIBRE FIELD FIEND FIERY FIFTH FIFTY
FIGHT FILTH FINAL FINCH FIRST FIXED FIXER FIZZY FJORD FLACK FLAIR FLAKE FLAKY FLAME
FLANK FLARE FLASH FLASK FLEET FLESH FLICK FLIER FLING FLINT FLIRT FLOAT FLOCK FLOOD
FLOOR FLORA FLOSS FLOUR FLOWN FLUID FLUKE FLUNG FLUNK FLUSH FLUTE FOAMY FOCAL FOCUS
FOGGY FOIST FOLIO FOLKS FOLLY FORAY FORCE FORGE FORGO FORTE FORTH FORTY FORUM FOUND
FRAME FRANK FRAUD FREAK FREED FRESH FRIAR FRIED FRILL FRISK FRIZZ FROCK FROGS FRONT
FROST FROTH FROWN FROZE FRUIT FRYER FUDGE FULLY FUNGI FUNKY FUNNY FURRY FUSSY FUZZY
GAILY GAMER GAMMA GAMUT GASSY GAUDY GAUGE GAUNT GAUZE GAVEL GAWKY GAZER GECKO GEEKY
GEESE GENIE GENRE GHOST GIANT GIDDY GIFTS GIRLS GIVEN GIVER GLADE GLAND GLARE GLASS
GLAZE GLEAM GLEAN GLIDE GLINT GLOAT GLOBE GLOOM GLORY GLOSS GLOVE GLYPH GNASH GNOME
GOALS GOATS GODLY GOING GOODS GOOEY GOOSE GORGE GOUGE GOURD GRACE GRADE GRAFT GRAIL
GRAIN GRAND GRANT GRAPE GRAPH GRASP GRASS GRATE GRAVE GRAVY GRAZE GREAT GREED GREEN
GREET GRIEF GRILL GRIME GRIMY GRIND GRIPE GROAN GROIN GROOM GROPE GROSS GROUP GROUT
GROVE GROWL GROWN GRUEL GRUFF GRUNT GUARD GUAVA GUESS GUEST GUIDE GUILD GUILT GUISE
GULCH GULLY GUMBO GUMMY GUPPY GUSTO GUSTY GYPSY HABIT HAIRY HALVE HANDY HAPPY HARDY
HAREM HARPY HARRY HARSH HASTE HASTY HATCH HATED HATER HAUNT HAUTE HAVEN HAVOC HAZEL
HEADS HEARD HEART HEATH HEAVE HEAVY HEDGE HEFTY HEIST HELIX HELLO HENCE HERON HILLY
HINGE HIPPO HIPPY HITCH HOARD HOBBY HOIST HOLLY HOMER HONEY HONOR HORDE HORNY HORSE
HOTEL HOUND HOUSE HOVEL HOVER HOWDY HUMAN HUMID HUMOR HUMPH HUMUS HUNCH HUNKY HURRY
HUSKY HUSSY HUTCH HYDRO HYENA HYMEN HYPER ICING IDEAL IDIOM IDIOT IDLER IDYLL IGLOO
IMAGE IMBUE IMPEL IMPLY INANE INBOX INCUR INDEX INEPT INERT INFER INGOT INLAY INLET
INNER INPUT INTER INTRO IONIC IRATE IRONY ISLET ISSUE ITCHY IVORY JAUNT JAZZY JELLY
JERKY JETTY JEWEL JIFFY JOINT JOIST JOKER JOLLY JOUST JUDGE JUICE JUICY JUMBO JUMPY
JUNTA JUROR KAPPA KARMA KAYAK KEBAB KHAKI KINKY KIOSK KITTY KNACK KNAVE KNEAD KNEED
KNEEL KNELT KNIFE KNOCK KNOLL KNOWN KOALA KRILL LABEL LABOR LADEN LADLE LAGER LANCE
LANDS LANES LANKY LAPEL LAPSE LARGE LARVA LASER LASSO LATCH LATER LATHE LATTE LAUGH
LAYER LEACH LEAFY LEAKY LEANT LEAPT LEARN LEASE LEAST LEAVE LEDGE LEECH LEERY LEFTY
LEGAL LEGGY LEMON LEMUR LEPER LEVEL LEVER LIBEL LIEGE LIGHT LIKEN LILAC LIMBO LIMIT
LINEN LINER LINGO LINKS LIONS LIPID LITHE LIVER LIVID LLAMA LOAMY LOATH LOBBY LOCAL
LOCUS LODGE LOFTY LOGIC LOGIN LOOPY LOOSE LORRY LOSER LOUSE LOUSY LOVER LOWER LOWLY
LOYAL LUCID LUCKY LUMEN LUMPY LUNAR LUNCH LUNGE LUPUS LURCH LURID LUSTY LYING LYMPH
LYNCH LYRIC MACAW MACHO MACRO MADAM MADLY MAFIA MAGIC MAGMA MAIZE MAJOR MAKER MAMBO
MAMMA MANGO MANGY MANIA MANIC MANLY MANOR MAPLE MARCH MARRY MARSH MASON MASSE MATCH
MATEY MAUVE MAXIM MAYBE MAYOR MEALY MEANT MEATY MECCA MEDAL MEDIA MEDIC MELEE MELON
MERCY MERGE MERIT MERRY METAL METER METRO MICRO MIDGE MIDST MIGHT MILKY MIMIC MINCE
MINER MINIM MINOR MINTY MINUS MIRTH MISER MISSY MOCHA MODAL MODEL MODEM MOGUL MOIST
MOLAR MOLDY MONEY MONTH MOODY MOOSE MORAL MORON MORPH MOSSY MOTEL MOTIF MOTOR MOTTO
MOULT MOUND MOUNT MOURN MOUSE MOUSY MOUTH MOVER MOVIE MOWER MUCKY MUCUS MUDDY MULCH
MUMMY MUNCH MURAL MURKY MUSHY MUSIC MUSKY MUSTY MYRRH NADIR NAIVE NANNY NASAL NASTY
NATAL NAVAL NAVEL NEEDY NEIGH NERDY NERVE NEVER NEWER NEWLY NICER NICHE NIECE NIGHT
NINJA NINNY NINTH NOBLE NOBLY NOISE NOISY NOMAD NOOSE NORTH NOSEY NOTCH NOVEL NUDGE
NURSE NUTTY NYLON NYMPH OAKEN OBESE OCCUR OCEAN OCTAL OCTET ODDLY OFFAL OFFER OFTEN
OLDEN OLDER OLIVE OMBRE OMEGA ONION ONSET OPERA OPINE OPIUM OPTIC ORBIT ORDER ORGAN
OTHER OTTER OUGHT OUNCE OUTDO OUTER OUTGO OVARY OVATE OVERT OVINE OVOID OWING OWNER
OXIDE OZONE PADDY PAGAN PAINT PALER PALSY PANEL PANIC PANSY PAPAL PAPER PARER PARKA
PARRY PARSE PARTY PASTA PASTE PASTY PATCH PATIO PATSY PATTY PAUSE PAYEE PAYER PEACE
PEACH PEARL PECAN PEDAL PENAL PENCE PENNE PENNY PERCH PERIL PERKY PESKY PESTO PETAL
PETTY PHASE PHONE PHONY PHOTO PIANO PICKY PIECE PIETY PIGGY PILOT PINCH PINEY PINKY
PINTO PIPER PIQUE PITCH PITHY PIVOT PIXEL PIXIE PIZZA PLACE PLAID PLAIN PLAIT PLANE
PLANK PLANT PLATE PLAZA PLEAD PLEAT PLIED PLIER PLUCK PLUMB PLUME PLUMP PLUNK PLUSH
POESY POINT POISE POKER POLAR POLKA POLYP POOCH POPPY PORCH POSER POSIT POSSE POUCH
POUND POUTY POWER PRANK PRAWN PREEN PRESS PRICE PRICK PRIDE PRIED PRIME PRIMO PRINT
PRIOR PRISM PRIVY PRIZE PROBE PRONE PRONG PROOF PROSE PROUD PROVE PROWL PROXY PRUDE
PRUNE PSALM PUBIC PUDGY PUFFY PULPY PULSE PUNCH PUPAL PUPIL PUPPY PUREE PURER PURGE
PURSE PUSHY PUTTY PYGMY QUACK QUAIL QUAKE QUALM QUARK QUART QUASH QUASI QUEEN QUEER
QUELL QUERY QUEST QUEUE QUICK QUIET QUILL QUILT QUIRK QUITE QUOTA QUOTE QUOTH RABBI
RABID RACER RADAR RADII RADIO RAINY RAISE RAJAH RALLY RALPH RAMEN RANCH RANDY RANGE
RAPID RARER RASPY RATIO RATTY RAVEN RAYON RAZOR REACH REACT READY REALM REARM REBAR
REBEL REBUS REBUT RECAP RECUR RECUT REEDY REFER REFIT REGAL REHAB REIGN RELAX RELAY
RELIC REMIT RENAL RENEW REPAY REPEL REPLY RERUN RESET RESIN RETCH RETRO RETRY REUSE
REVEL REVUE RHINO RHYME RIDER RIDGE RIFLE RIGHT RIGID RIGOR RINSE RIPEN RIPER RISEN
RISER RISKY RIVAL RIVER RIVET ROACH ROAST ROBIN ROBOT ROCKY RODEO ROGER ROGUE ROOMY
ROOST ROTOR ROUGE ROUGH ROUND ROUSE ROUTE ROVER ROWDY ROWER ROYAL RUDDY RUDER RUGBY
RULER RUMBA RUMOR RUPEE RURAL RUSTY SADLY SAFER SAINT SALAD SALLY SALON SALSA SALTY
SALVE SALVO SANDY SANER SAPPY SASSY SATIN SATYR SAUCE SAUCY SAUNA SAUTE SAVOR SAVOY
SAVVY SCALD SCALE SCALP SCALY SCAMP SCANT SCARE SCARF SCARY SCENE SCENT SCION SCOFF
SCOLD SCONE SCOOP SCOPE SCORE SCORN SCOUR SCOUT SCOWL SCRAM SCRAP SCREE SCREW SCRUB
SCRUM SCUBA SEDAN SEEDY SEGUE SEIZE SEMEN SENSE SEPIA SERIF SERUM SERVE SETUP SEVEN
SEVER SEWER SHACK SHADE SHADY SHAFT SHAKE SHAKY SHALE SHALL SHALT SHAME SHANK SHAPE
SHARD SHARE SHARK SHARP SHAVE SHAWL SHEAR SHEEN SHEEP SHEER SHEET SHEIK SHELF SHELL
SHIED SHIFT SHINE SHINY SHIRE SHIRK SHIRT SHOAL SHOCK SHONE SHOOK SHOOT SHORE SHORN
SHORT SHOUT SHOVE SHOWN SHOWY SHREW SHRUB SHRUG SHUCK SHUNT SHUSH SHYLY SIEGE SIEVE
SIGHT SIGMA SILKY SILLY SINCE SINEW SINGE SIREN SISSY SIXTH SIXTY SKATE SKEIN SKIDS
SKIER SKIFF SKILL SKIMP SKIRT SKULK SKULL SKUNK SLACK SLAIN SLANG SLANT SLASH SLATE
SLAVE SLEEK SLEEP SLEET SLEPT SLICE SLICK SLIDE SLIME SLIMY SLING SLINK SLURP SLUSH
SLYLY SMACK SMALL SMART SMASH SMEAR SMELL SMELT SMILE SMIRK SMITE SMITH SMOCK SMOKE
SMOKY SMOTE SNACK SNAFU SNAIL SNAKE SNAKY SNARE SNARL SNEAK SNEER SNIDE SNIFF SNIPE
SNOOP SNORE SNORT SNOUT SNOWY SNUCK SNUFF SOAPY SOARE SOBER SOGGY SOLAR SOLID SOLVE
SONAR SONIC SOOTH SOOTY SORRY SOUND SOUTH SOWER SPACE SPADE SPANK SPARE SPARK SPASM
SPAWN SPEAK SPEAR SPECK SPEED SPELL SPELT SPEND SPENT SPERM SPICE SPICY SPIED SPIEL
SPIKE SPIKY SPILL SPILT SPINE SPINY SPIRE SPITE SPLAT SPLIT SPOIL SPOKE SPOOF SPOOK
SPOOL SPOON SPORE SPORT SPOUT SPRAY SPREE SPRIG SPUNK SPURN SPURT SQUAD SQUAT SQUIB
STACK STAFF STAGE STAID STAIN STAIR STAKE STALE STALK STALL STAMP STAND STANK STARE
STARK START STASH STATE STAVE STEAD STEAK STEAL STEAM STEED STEEL STEEP STEER STEIN
STERN STICK STIFF STILL STILT STING STINK STINT STOCK STOIC STOKE STOLE STOMP STONE
STONY STOOD STOOL STOOP STORE STORK STORM STORY STOUT STOVE STRAP STRAW STRAY STRIP
STRUT STUCK STUDY STUFF STUMP STUNG STUNK STUNT STYLE SUAVE SUGAR SUING SUITE SULKY
SULLY SUMAC SUNNY SUPER SURER SURGE SURLY SUSHI SWAMI SWAMP SWARM SWASH SWATH SWEAR
SWEAT SWEEP SWEET SWELL SWEPT SWIFT SWILL SWINE SWING SWIRL SWISH SWOON SWOOP SWORD
SWORE SWORN SWUNG SYNOD SYRUP TABBY TABLE TABOO TACIT TACKY TAFFY TAINT TAKEN TAKER
TALLY TALON TAMER TANGO TANGY TAPER TAPIR TARDY TAROT TASTE TASTY TATTY TAUNT TAWNY
TEACH TEARY TEASE TEDDY TEETH TEMPO TENET TENOR TENSE TENTH TEPEE TEPID TERRA TERSE
TESTY THANK THEFT THEIR THEME THERE THESE THETA THICK THIEF THIGH THING THINK THIRD
THONG THORN THOSE THREE THREW THROB THROW THRUM THUMB THUMP THYME TIARA TIBIA TIDAL
TIGER TIGHT TILDE TIMER TIMID TIPSY TITAN TITHE TITLE TOAST TODAY TODDY TOKEN TONAL
TONGA TONIC TOOTH TOPAZ TOPIC TORCH TORSO TORUS TOTAL TOTEM TOUCH TOUGH TOWEL TOWER
TOXIC TOXIN TRACE TRACK TRACT TRADE TRAIL TRAIN TRAIT TRAMP TRASH TRAWL TREAD TREAT
TREND TRIAD TRIAL TRIBE TRICE TRICK TRIED TRIER TRITE TROLL TROOP TROPE TROUT TROVE
TRUCE TRUCK TRUER TRULY TRUMP TRUNK TRUSS TRUST TRUTH TRYST TUBAL TUBER TULIP TULLE
TUMOR TUNIC TURBO TUTOR TWANG TWEAK TWEED TWEET TWICE TWINE TWIRL TWIST TWIXT TYING
UDDER ULCER ULTRA UMBRA UNCLE UNCUT UNDER UNDID UNDOING UNFED UNFIT UNIFY UNION UNITE
UNITY UNLIT UNMET UNSET UNTIE UNTIL UNWED UNZIP UPPER UPSET URBAN URINE USAGE USHER
USING USUAL USURP UTILE UTTER VAGUE VALET VALID VALOR VALUE VALVE VAPID VAPOR VAULT
VAUNT VEGAN VENOM VENUE VERGE VERSE VERSO VERVE VICAR VIDEO VIGIL VIGOR VILLA VINYL
VIOLA VIPER VIRAL VIRUS VISIT VISOR VISTA VITAL VIVID VIXEN VOCAL VODKA VOGUE VOICE
VOILA VOMIT VOTER VOUCH VOWEL VYING WACKY WAFER WAGER WAGON WAIST WAIVE WALTZ WARTY
WASTE WATCH WATER WAVER WAXEN WEARY WEAVE WEDGE WEEDY WEIGH WEIRD WELCH WELSH WENCH
WHACK WHALE WHARF WHEAT WHEEL WHELP WHERE WHICH WHIFF WHILE WHINE WHINY WHIRL WHISK
WHITE WHOLE WHOOP WHOSE WIDEN WIDER WIDOW WIDTH WIELD WIGHT WILLY WIMPY WINCE WINCH
WINDY WISER WISPY WITCH WITTY WOKEN WOMAN WOMEN WOODY WOOER WOOLY WOOZY WORDS WORDY
WORLD WORRY WORSE WORST WORTH WOULD WOUND WOVEN WRACK WRATH WREAK WRECK WREST WRING
WRIST WRITE WRONG WROTE WRUNG WRYLY YACHT YEARN YEAST YIELD YOUNG YOUTH ZEBRA ZESTY
ZONAL
`;

export const VALID_WORDS = (() => {
  const set = new Set();
  for (const raw of COMMON_FIVE_WORDS.trim().split(/\s+/)) {
    const clean = raw.trim().toUpperCase();
    if (/^[A-Z]{5}$/.test(clean)) set.add(clean);
  }
  for (const p of TARGET_PUZZLES) {
    set.add(p.word);
  }
  return set;
})();

export function countSharedDistinctLetters(a, b) {
  const setA = new Set(a);
  const setB = new Set(b);
  let shared = 0;
  for (const ch of setA) {
    if (setB.has(ch)) shared += 1;
  }
  return shared;
}

/** Pick a deterministic 5-letter Echo Anchor sharing exactly 2 distinct letters with `target`. */
export function selectEchoAnchor(target, rng) {
  const candidates = [];
  for (const word of VALID_WORDS) {
    if (word === target) continue;
    if (countSharedDistinctLetters(word, target) === 2) {
      let exactMatches = 0;
      for (let i = 0; i < 5; i += 1) {
        if (word[i] === target[i]) exactMatches += 1;
      }
      if (exactMatches === 0) candidates.push(word);
    }
  }
  const pool = candidates.length > 0 ? candidates : ['TRACE', 'SLATE', 'AUDIO'];
  return pool[Math.floor(rng() * pool.length)];
}
