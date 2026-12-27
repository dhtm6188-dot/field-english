// ID | lesson goal | situation for the challenge | feedback | two conversation settings
const sceneEnglish = Object.fromEntries(`
checkin|Check a bag, request a seat and find out where to collect your luggage.|You want to check the suitcase and keep your backpack with you.|“Just” limits the answer to the suitcase. The backpack is coming on board.|Waiting in line|Finishing check-in
produce|Tell vegetables apart and check how much they cost.|The broccoli is marked $2.49/lb. Check what the price means.|“lb” stands for pound. A price per head would be for one whole head of broccoli.|A deal on strawberries|Checking your shopping list
taxi|Help a driver find you, give an address and pick a drop-off spot.|Your driver can’t see you. You’re outside Door 4 at Terminal 2 in a blue jacket.|Give your current location and a visible detail. The street address is your destination.|A friend gives you a lift|Rush hour
class|Ask about a step you missed and check your understanding.|You heard every word but don’t understand why the teacher divided by twelve.|Ask about the calculation itself. Speaking louder would only help with volume.|Talking to a teaching assistant|Checking with a classmate
plan|Compare flights, read an itinerary and check what your fare covers.|Before you buy a ticket, find out whether the price covers a checked bag.|“Does that include …?” asks what you get for the price.|Comparing fares|Deciding when to book
security|Follow checkpoint instructions and confirm what stays in your bag.|Your laptop is in your backpack. Repeat the instruction back to make sure you understood.|“Leave it in” and “keep it in” mean the same thing here. Follow the officer’s instructions at your checkpoint.|A heads-up in line|After the checkpoint
gate|Read the departures board and follow a gate change.|You’re at B12. Find out where to go after the announcement.|Listen for “from” and “to.” The number after “to” is the new gate.|A mix-up at the gate|Almost time to board
flight|Find your seat, get past a seatmate and ask for a drink.|You want water without bubbles or ice.|Still water has no bubbles. Ask for no ice separately.|After a long flight|Waking up on board
entry|Recognize questions about your plans, the length of your stay and your address.|In this example, you’re attending a conference for six days. Answer only the question asked.|“How long” asks for a duration. Always give accurate information about your own trip.|Finding your documents|Telling a friend how it went
bags|Find your carousel, describe a missing suitcase and ask about rechecking it.|Your bag hasn’t arrived. Help the agent recognize it.|“What does it look like?” asks about appearance. Mention the color and a distinctive feature.|Watching the carousel|Your bag finally arrives
kitchen|Ask a roommate for a bowl and explain how to prepare vegetables.|Your roommate has washed the zucchini. Ask for thin circular slices.|Rounds are circles. Dicing produces small cubes, and peeling removes the skin.|A quick dinner|Sharing the cleanup
coffee|Order a drink, customize it and find the pickup counter.|You’ve ordered an iced latte. You need to take it to class.|“To go” means you’re taking the order with you. “For here” means you’ll stay.|A coffee invitation|Picking up the tab
apps|Share a location, join a group chat and recognize common app names.|Two entrances share an address. You need to meet at the east entrance.|A map pin identifies the precise meeting point. A ZIP code covers a wider area.|Making plans by text|Finding a link
friends|Accept an invitation or suggest a different day without sounding abrupt.|You have class tonight but would like to meet on Friday.|A rain check postpones the invitation. Suggest a day to show you’re interested.|Friday dinner|Heading home
home|Give delivery instructions and help a courier find your apartment.|Ask the courier to leave your package in the mailroom.|A short answer with the exact location is enough here.|The buzzer is broken|A roommate helps out
library|Find a book, join a waiting list and reserve a study room.|Someone else has the book. Ask to borrow it when it comes back.|A hold puts you in line for a copy. You renew a book you already have.|Before finals|Dividing up the work
tour|Book a tour and ask about noise, natural light and monthly costs.|You’ve seen the model apartment. Ask to see the one you would rent.|The “actual unit” is the apartment you’d live in. The model only shows a typical layout.|Adding up costs|Comparing impressions
lease|Ask about deposits, lease terms and the paperwork you need.|You’ve heard the total. Ask the agent to list the individual charges.|An itemized breakdown lists each charge separately.|Talking to a roommate|Reading the lease
repair|Describe the problem, say where it is and arrange a visit.|Thursday works, but you need the technician to call first.|Use “before” to make the order of events clear.|Texting a roommate|Checking on the repair
moveout|Arrange an inspection and ask about deductions from your deposit.|A scratch was already there when you moved in. Offer evidence.|Mention the timing and the photos that document the original condition.|Packing together|Checking the charges
clinic|Book a visit and request an interpreter if you need one.|Move Thursday’s appointment to next week.|Rescheduling changes the date. Canceling altogether removes the appointment.|Asking for an opening|Updating a friend
symptoms|Explain where it hurts, when it started and how it affects you.|Describe how frequently the symptom occurs.|“How often” asks for frequency. A starting date answers “since when.”|Missing a get-together|Before leaving the clinic
pharmacy|Check the prescription label with a pharmacist and ask about refills.|The abbreviations are unfamiliar. Ask for everyday language.|“In plain English” means in words that are easy to understand. Check your own instructions with your pharmacist.|At the pharmacy counter|Checking the units
billing|Compare a bill with an explanation of benefits and question a charge.|Find out whether a doctor is part of your plan’s network.|Name your plan and ask if the doctor is in network for that plan.|Reaching the right department|Checking the total
account|Compare account types, documents and fees.|You heard the bank may waive a monthly fee. Ask how to qualify.|Waiving a fee means the bank doesn’t charge it. A refund comes after payment.|Scheduling a branch visit|Comparing banks
cash|Use an ATM and ask when a deposited check will be available.|The ATM gave you no cash, but the money came out of your account.|“Debited” means the account balance went down. State both what happened at the machine and what the account shows.|Asking for change|At the ATM
payments|Set up a transfer and confirm the cost and timing.|You know when the money leaves your account. Ask when it arrives.|The send date and the date the recipient gets the funds can differ.|Checking the rent payment|Setting up autopay
cardhelp|Explain the difference between a missing card, an unfamiliar charge and a duplicate payment.|You bought something at this store, but the amount on the bill is wrong.|Confirm the purchase first, then explain the amount is incorrect.|Reporting a duplicate charge|Telling your family
rental|Check what the price includes and record existing damage.|Make sure the rental company has recorded a dent you found.|The inspection report is where you want the existing damage noted.|An offer to upgrade|Checking the luggage
road|Recognize road signs, lane directions and exit numbers.|Your directions say to take the second right. Check which turn to pass.|Count the turns on the right, not the lanes.|A missed turn|Updating your arrival time
fuel|Prepay for gas, find a charger and read parking signs.|The parking machine asks for your license plate number.|Read the plate on your vehicle. The painted number identifies the parking space.|Checking the fuel gauge|Parking at a restaurant
breakdown|Tell a dispatcher where you are and describe the problem.|The dispatcher needs to know which way you were traveling.|A compass direction and the name of a city help identify the correct side of the road.|Calling a friend|The repair shop calls
interview|Describe your experience and ask about the hiring process.|A recruiter asks when you can start work.|Give a time frame and say when it starts, such as the date you accept an offer.|A recruiter gets in touch|After the interview
onboarding|Find your manager, collect equipment and ask for file access.|You can open the file but can’t change it.|Read-only access lets you view a file. Ask for edit access to make changes.|A colleague shows you around|Updating your manager
meeting|Report progress, describe a delay and agree on the next step.|Explain what is delaying your project.|“Holding this up” means causing a delay. Name the decision you’re waiting for.|Getting back on topic|Checking everyone agrees
handoff|Arrange coverage and tell a coworker what needs attention while you’re away.|Tell a colleague which task cannot wait until you return.|A useful handoff names the action and its deadline.|Trading shifts|After covering a shift
welcome|Find the check-in desk, get a student ID and ask for directions.|A volunteer says the building is just past the clock tower.|Walk a little beyond the landmark when you hear “just past.”|Asking a volunteer|Joining a new classmate
dorm|Choose a bed and agree on shared chores, noise and visitors.|You’re happy to have guests if you and your roommate tell each other first.|Giving a heads-up means letting someone know in advance.|A late phone call|Meeting your resident assistant
enroll|Read enrollment messages and ask about waitlists, credits and scheduling conflicts.|The system says you lack a prerequisite. You took a similar course elsewhere.|Explain what you took and ask whether it counts. Don’t assume approval.|Comparing schedules|Talking to an advisor
clubs|Ask about club fees, trial sessions and campus dining.|You’d like to try one session before joining for a year.|“Before I commit” lets you ask about trying the activity first.|Heading to lunch|At a club booth
mentor|Explain your research interest and turn a broad topic into a specific question.|Explain how your study differs from earlier work.|Contrast the outcomes being studied. Applications and hiring are different steps.|Asking for a meeting|Discussing a research idea
analysis|Explain your sample, how you handled missing data and what the results support.|A listener wants to know how precise the estimate is.|A confidence interval describes uncertainty around the estimate.|Checking the sample size|Questions in a research meeting
conference|Present a finding, clarify a question and explain what you haven’t tested.|You missed the last few words of a question.|“Catch” means hear or understand. Say which part you want repeated.|A time reminder|Continuing over coffee
revision|Read an editorial decision and explain where you revised the paper.|You clarified the sampling procedure on page six. Tell the reviewer.|A specific response says what changed and where to find it.|Sharing revision work|The last check
musicshop|Rent an instrument, check the accessories and book a practice room.|Find out if the monthly rental includes the case.|Ask whether the case is included in the monthly rate.|Booking a time slot|Tuning up before rehearsal
florist|Choose a bouquet within budget and arrange delivery.|You want to spend thirty dollars including the vase.|Mention the vase to make your total budget clear.|Arranging delivery|Choosing a color
marketday|Ask about pricing, ripeness and what is in season.|You need to know if the price is per pound or per luffa.|Ask “per pound or each” to distinguish weight from a price per item.|Checking the price|Asking about payment
holidayvisit|Reply to an invitation, offer to bring a dish and thank the host.|Accept a dinner invitation and ask what to bring.|Accept with “I’d love to” before offering to bring something.|At the door|Leaving a party
gymvisit|Ask about day passes, check the locker policy and share equipment.|Someone is resting between sets. Ask to use the rack while they rest.|“Work in” means to take turns on the same equipment.|Waiting for equipment|Checking whether a bench is free
campsite|Check in, rent equipment and ask about the length of a trail.|Ask how far you will have to carry your gear from the parking lot.|Name the starting point to get the walking distance.|Returning borrowed equipment|Checking trail mileage
diner|Ask for a table, change a side and pay separately.|Four people want to pay for what they each ordered, not equal shares.|Separate checks allow each guest to pay for their own order.|Taking time to choose|Asking for dressing
retail|Ask for a price check, use a discount and arrange an exchange.|The register shows a higher price than the shelf. Ask the cashier to check.|Mention the lower shelf price when asking for a price check.|Checking for a duplicate charge|Exchanging a size
babyshop|Ask to fold a stroller and check which accessories are included.|You want to know whether the stroller price includes a rain cover.|Ask what it comes with to check what the price includes.|Asking for a demonstration|Packing the diaper bag
petshop|Choose a harness, ask about fit and talk to other dog owners.|Your dog is nervous. Ask the other owner to keep a little distance.|Asking for a little space politely sets a boundary.|Exchanging an item|Meeting a dog
transfers|Find the right stop, change buses and ask the driver for a reminder.|You are on the bus. Ask the driver to remind you at Pine Street.|“Let me know” asks for a reminder.|Checking the direction|Asking about arrival time
examvisit|Identify equipment and ask what will happen next.|You missed the next step. Ask for a slower explanation.|“Go over it again” asks the speaker to repeat an explanation.|Asking to pause|Understanding technical terms
shirt|Point out a collar, cuff or seam and explain where a shirt feels tight.|The shoulders fit. Only the collar feels tight.|The collar goes around the neck.|Finding your size|Choosing an outfit
jeans|Ask a tailor to adjust the waist or length.|The length is fine. You only want a smaller waist.|Take in means make narrower. Let out means make wider.|Trying on jeans|A sales assistant explains
shoes|Ask for a different fit and explain where a shoe rubs.|You want half a size larger.|“Up” means larger. Specify half a size.|Breaking in shoes|A reminder at the door
jacket|Compare fabrics, fastenings and removable parts.|Ask whether you can take the hood off the jacket.|Detachable means you can remove it. Adjustable means you can change the fit.|Before heading out|Choosing a layer
exterior|Name parts of a car and point out existing damage.|Confirm that the chip is in the front glass.|The windshield is the large front window.|Returning a rental|Checking a mark
garage|Describe a sound and ask what a repair quote covers.|Ask whether the estimate includes the mechanic’s time.|Labor is the cost of the work. Parts are the components.|The shop calls|An update for a friend
tools|Match a fastener to a sample and ask for the right tool.|You need a thin metal ring that fits over a bolt.|A washer is a flat ring. A nut has threads inside.|Asking an assistant|Assembling furniture
paint|Pick a finish, match a color and choose painting supplies.|You only want a small amount to test the color.|A sample pot lets you test a color before buying a larger can.|Comparing colors|Before moving out
vanity|Ask for toiletries and report a problem with a bathroom fixture.|You forgot the brush you use to clean your teeth.|The brush is the tool. Toothpaste is what you put on it.|Before going out|Restocking supplies
shower|Describe water temperature, bathroom supplies and cleaning tasks.|Ask for the mat on the floor next to the shower.|A bath mat goes on the floor. The curtain hangs from a rod.|Sharing a bathroom|A wet floor
meat|Describe the cut, thickness and amount you want at the meat counter.|You need narrow pieces of beef for a stir-fry.|Strips are long and narrow. Grinding produces small bits of meat.|Checking the weight|Trimming the fat
spice|Tell whole spices from ground ones and ask for just the right amount.|A friend wants the spice called cloves, not garlic.|Whole cloves are small brown spices. A clove of garlic is one segment of a bulb.|Cooking together|Ordering at a restaurant
prep|Tell slices, strips, cubes and wedges apart.|Your roommate wants round slices of zucchini.|Rounds are circles. Strips are long and cubes are chunky.|Splitting the prep|Making a salad
laundry|Read a care label, choose a cycle and ask about drying clothes.|The label says “dry flat.”|Spread the garment on a flat surface to dry.|Sharing a washer|Getting ready to go
sewing|Explain what needs mending and ask a tailor to fix it.|A button fell off and you want the same one attached again.|“Sew it back on” means reattach the original button.|Borrowing sewing supplies|Picking up clothes
utensils|Choose a utensil for whisking, flipping or serving.|You need a tool to grip and lift hot pasta.|Tongs grip food. A whisk beats ingredients and a grater shreds them.|Sharing kitchen duties|Dinner is almost ready
foyer|Get ready to leave and tell guests where to put their belongings.|A guest asks whether to take their shoes off. You have slippers ready.|“Off” means take the shoes off. Offer the slippers as a courtesy.|Waiting for a roommate|On the stairs
porch|Give a courier directions and check a delivery.|The courier is at the front door. You’d like the package at the back.|“Around to the back” tells the courier to go around the house.|A helpful neighbor|Finding the right house
parlor|Welcome a guest, rearrange furniture and tidy the room.|Your friend wants to put a drink on a wooden table. Ask them to protect the surface.|A coaster goes under a cup or glass.|Welcoming a friend|Making room on the sofa
screen|Find the remote, adjust the sound and choose something to watch.|The picture looks fine but you can’t hear anything.|Separate the picture from the sound when describing the problem.|Missing a line|Choosing a show
bedtime|Identify bedding, make the bed and get ready for sleep.|Your friend needs the sheet with elastic corners.|A fitted sheet wraps around the mattress.|Saying good night|The next morning
wardrobe|Sort clothes, put things away and find accessories.|Someone is looking for a shirt that you hung up.|A hanger holds clothes in the closet. Folded clothes might go in a drawer.|Before leaving|Sorting old clothes
stove|Find the right pan and share the cooking.|You’re using the burner at the back left of the stove.|Give both directions to identify one burner.|After work|Making dinner together
dining|Set places, offer more food and clear away dishes.|Your host wants the used dishes taken off the table.|Clear the table means remove the dishes. Set the table means put out the place settings.|Hosting friends|Offering seconds
green|Name plants and garden tools and describe new growth.|Your plant needs a larger pot. You aren’t planting seeds.|Repotting means moving an existing plant into another pot.|Talking to a neighbor|Asking for help while away
patio|Talk about the weather, dry laundry and clean the balcony.|You want the clothes taken from outside into the house.|“Bring in” moves the laundry inside. “Hang out” takes it outside.|A change in the weather|Tea outside
bench|Ask for the right tool and organize a garage workbench.|You need the clamp mounted on the workbench.|A vise is attached to the bench. Pliers are handheld.|Moving a box|A missing tool
hobby|Check your bike, pack sports gear and load the car.|You need to put air in a bicycle tire.|A pump adds air to the tire.|Getting ready to camp|Putting gear away
`.trim().split('\n').map(row=>{
  const [id,goal,task,why,...contexts]=row.split('|');
  return [id,{goal,task,why,contexts}];
}));

const englishTips = Object.fromEntries(`
checkin|You check in for a flight, but you check a bag. “Any bags to check?” means “Are you sending any bags to the hold?”
produce|In the US, ask for zucchini. In Britain, ask for courgettes. A whole piece of broccoli is a head of broccoli.
taxi|Give a precise pickup point first, then something the driver can see, such as the color of your jacket.
class|“Could you go over that last step?” invites the instructor to explain it again. Office hours are a chance to ask questions outside class.
plan|A nonstop flight makes no intermediate stops. Check airport codes and local dates before comparing itineraries.
security|“Take it out” and “leave it in” mean opposite things. Check which instruction applies at your checkpoint.
gate|A terminal contains many gates. Boarding time tells you when boarding begins. Departure time tells you when the flight is scheduled to leave.
flight|To get past a seatmate, try “Excuse me, could I squeeze by?” To ask for something, try “Could I get …?”
entry|These are fictional practice answers. Always give accurate information about your own plans. “How long” and “where” ask for different things.
bags|“Checked through” describes the destination on a bag tag. Ask whether you need to collect and recheck the bag on the way.
kitchen|A bowl is the container. A bowl of rice is a serving. Ask for thin rounds when you want thin circular slices.
coffee|In the US you may hear “For here or to go?” In Britain, listen for “Eat in or take away?”
apps|“Drop a pin” means mark a point on a map. To ask for a private message on a social platform, try “DM me.”
friends|“I’m down” can mean “Count me in.” If you can’t go, a rain check leaves the invitation open for another day.
home|The first floor in the US often means the ground floor in the UK. Check the floor labels in the building.
library|“Check out” can mean borrow a library book. At a hotel it means finish your stay.
tour|Ask to see the actual unit. A model apartment may have a different view or different furnishings.
lease|Ask which payments are refundable. A deposit and a fee can have different conditions. Check the written agreement.
repair|Give your unit number, the location and what you can see. “It’s dripping” describes individual drops.
moveout|A walk-through is a chance to inspect the apartment together. Ask about the timeline for your own deposit.
clinic|If you’re new to this practice, ask what to bring. You can also ask for an interpreter when you book.
symptoms|Describe what you feel. “It hurts here” plus a gesture is a useful start. These are language exercises, not a diagnosis.
pharmacy|Dose means how much at a time. Frequency means how often. Ask your pharmacist to explain your own prescription.
billing|An explanation of benefits describes how the insurer processed a claim. Compare it with the bill from your provider.
account|In the US, people often call an everyday bank account a checking account. In the UK, you may hear current account.
cash|The current and available balances can differ. Ask “When will the funds be available?”
payments|Scheduled means arranged for a particular date. Ask separately when the recipient will receive the funds.
cardhelp|“I don’t recognize this charge” expresses uncertainty. “I didn’t authorize it” makes a more specific claim.
rental|In the US, look for car rentals. In the UK, look for car hire. Ask which extras are optional.
road|Listen for the exit number and lane. These examples are for language practice. Follow local signs and rules on the road.
fuel|Gas station is common in the US. Petrol station is common in the UK. Ask the rental company about your vehicle’s requirements.
breakdown|When describing a problem, give the road, direction and nearest landmark. This exercise covers vocabulary for a call once safely parked.
interview|When asked about yourself, connect your experience to this role and give one concrete example.
onboarding|You report to your manager. You report a problem to the help desk.
meeting|Try giving your update in three parts. What’s done? What’s in the way? Who can help?
handoff|“Could you cover for me?” is a request to take over temporarily. Confirm what needs doing and by when.
welcome|A student center is a common meeting place. The registrar’s office handles student records at many US colleges.
dorm|RA often stands for resident assistant. Ask your RA where to find your hall’s rules about visitors and noise.
enroll|Waitlisted means you are waiting for a place. Look for enrollment confirmation before assuming you have a seat.
clubs|Joining a mailing list may only sign you up for updates. Ask about dues, auditions and time commitments.
mentor|Mention a specific paper you’ve read, explain your research question and say what you’d like to discuss.
analysis|An association means two things are related. A claim about a causal effect goes further. Explain what the evidence supports.
conference|Try restating the question before you answer. “We haven’t tested that yet” is a clear way to acknowledge a limit.
revision|“Revise and resubmit” is an invitation to send a revised paper. The editor still has to make a decision.
musicshop|Ask about rental rates by the hour or by the month. “Is that included?” checks whether an accessory costs extra.
florist|A stem is a single flower, a bunch is a group and a bouquet is an arrangement.
marketday|“Each” gives the price for one item and “per pound” gives the price by weight.
holidayvisit|“What can I bring?” lets the host suggest a contribution. Customs vary by family and occasion.
gymvisit|A rep is one repetition. A set is a group of reps. Ask “Can I work in?” to take turns between sets.
campsite|A campground is the whole area. A campsite can be your individual spot. Use the site number when asking for directions.
diner|Americans often ask for the check. In Britain, ask for the bill. Ask for separate checks to pay for individual orders.
retail|“Ring up” describes entering a price at the register. “It rang up at ten dollars” means that was the price shown at checkout.
babyshop|“Included” means it comes with the purchase. “Sold separately” means it costs extra.
petshop|In the US a dog walks on a leash. “May I pet your dog?” asks permission to touch the dog.
transfers|Get on and get off a bus or train. Say “change buses” or “transfer” when switching routes.
examvisit|Ask for plain language if a term is unclear. Check the details of any exam with your care team.
shirt|A button-up shirt has buttons down the front. A button-down collar has buttons holding its points in place.
jeans|W and L often stand for waist and inseam length. Fold the fabric to the length you want and say “About here.”
shoes|Sneakers in the US are often called trainers in Britain. Heel can refer to part of your foot or part of your shoe.
jacket|A hood is attached to a garment. A hat is worn separately. A puffer jacket can have different types of filling.
exterior|US drivers say hood and windshield. British drivers often say bonnet and windscreen.
garage|A car’s trunk in the US is its boot in Britain. A hatch is a rear door that opens upward.
tools|For many tools called wrenches in the US, British speakers say spanners. Ask for “a pair of pliers.”
paint|A store assistant asking about the finish wants to know how glossy the paint should be.
vanity|In a US public building, a common question is “Where’s the restroom?”
shower|Take a shower means wash under running water. Take a bath usually means get into a tub.
meat|Ground beef in the US is often called minced beef or beef mince in Britain.
spice|Whole describes a spice in one piece. Ground means it has been crushed into powder.
prep|Slice for flat pieces, dice for cubes and mince for very small pieces.
laundry|“Do the laundry” describes the chore. “A load of laundry” is one batch of clothes.
sewing|Thread can be a noun or a verb. Threading a needle means passing the thread through its eye.
utensils|Whisk and ladle both name a tool and describe what you do with it. Try “Ladle the soup into bowls.”
foyer|“Hang up your coat” means put it on a hook. “Hang up the phone” means end a call.
porch|“Leave it on the porch” tells a courier where to put a package. “Hand it to me” asks for it in person.
parlor|Couch and sofa often mean the same thing. “Tidy up” focuses on putting things back where they belong.
screen|Turn it down to lower the volume. Turn it off to stop the device.
bedtime|A fitted sheet has elastic corners. A duvet cover goes around a duvet.
wardrobe|A built-in space for clothes is often a closet in the US. A wardrobe is usually a separate piece of furniture.
stove|The burner is one place to put a pan. A range often combines a stovetop with an oven.
dining|Set the table before the meal, clear the dishes afterward, then wipe down the table.
green|Water can be a verb, as in “water the plants.” A pot on a balcony usually holds soil rather than soup.
patio|A balcony usually projects from an upper floor. A patio is often a paved outdoor area at ground level.
bench|Here, bench means a work surface. A garage sale is a way of selling things you no longer need.
hobby|For equipment, say “two pieces of gear.” The gears on a bike are countable.
`.trim().split('\n').map(row=>row.split('|')));
