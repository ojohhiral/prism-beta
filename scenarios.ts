import type { TestScenario } from "../types/diagnosis";

export const TEST_SCENARIOS: TestScenario[] = [
  {
    id: "competitor-knee-jerk",
    label: "Copying a Competitor",
    decision:
      "After seeing a competitor launch a flashy new feature on LinkedIn, I messaged my product lead mid-week to pause our regular improvement work and rush out a copy before Friday's meeting.",
    diagnosis: {
      decisionSummary: "Rushing to Copy a Competitor",
      rippleEffect: {
        leader: {
          firstOrderRelief:
            "You feel quick relief because you are moving fast and have something new to show instead of feeling left behind.",
          latentDebt:
            "You start letting competitors decide your calendar. Over time, you spend more energy reacting to others than building what your own customers actually pay for.",
        },
        team: {
          agencyImpact:
            "Your team stops putting real care into quarterly plans because they believe one competitor post can wipe out weeks of work overnight.",
          operationalExhaust:
            "Switching gears halfway through leaves half-done work lying around, creates sloppy shortcuts, and leaves the team tired and frustrated.",
        },
        customer: {
          experienceBleed:
            "Your current customers—who were waiting for everyday fixes—get a rushed add-on that looks nice in a demo but doesn't fix what actually slows them down.",
          brandPerception:
            "Your company starts looking like a copycat chasing trends rather than a confident brand that knows its own customers.",
        },
      },
      tangibleOutcomes: {
        leader: {
          fromFirstOrderRelief: {
            intangibleAnchor: "Quick Talking Point",
            tangibleManifestation:
              "You walk into Friday's meeting with a quick demo to show off, easing the worry of looking slow for a day.",
            measurableSignal: "1 rushed demo shown · 0 real customer orders",
            timeHorizon: "Right away · 1–5 days",
            earlyWarning:
              "People ask whether customers actually asked for this, and you don't have a clear answer.",
          },
          fromLatentDebt: {
            intangibleAnchor: "Always Chasing Rivals",
            tangibleManifestation:
              "Over the next few months, your own team and advisors keep bringing you competitor news instead of focusing on what grows repeat sales.",
            measurableSignal: "2–3 unplanned plan changes per quarter",
            timeHorizon: "Over time · 1–2 quarters",
            earlyWarning:
              "Your review meetings spend more time talking about competitors than talking about your own buyers.",
          },
        },
        team: {
          fromAgencyImpact: {
            intangibleAnchor: "Team Stops Planning Ahead",
            tangibleManifestation:
              "Leads stop doing deep customer research because they expect you to change the plan mid-month anyway.",
            measurableSignal: "30–40% less time spent talking to real customers",
            timeHorizon: "Soon · 4–8 weeks",
            earlyWarning:
              "In planning meetings, your leads stop pitching ideas and just ask, 'Tell us what you want built.'",
          },
          fromOperationalExhaust: {
            intangibleAnchor: "Half-Done Work & Rework",
            tangibleManifestation:
              "Key team members lose 2–3 full days shelving half-finished work, pushing important quality fixes out by weeks while small bugs pile up.",
            measurableSignal: "2–3 week delay on core fixes",
            timeHorizon: "Soon · 2–6 weeks",
            earlyWarning:
              "Unfinished tasks keep rolling over from week to week and last-minute fixes become normal.",
          },
        },
        customer: {
          fromExperienceBleed: {
            intangibleAnchor: "Everyday Issues Left Unfixed",
            tangibleManifestation:
              "Loyal customers keep running into the same annoying issues that your team paused fixing, leading to more angry support calls and messages.",
            measurableSignal: "+15–25% more customer complaints on basics",
            timeHorizon: "Soon · 3–6 weeks",
            earlyWarning:
              "Customers bring up old bugs on calls while almost nobody uses the rushed new feature.",
          },
          fromBrandPerception: {
            intangibleAnchor: "Harder to Stand Out on Price",
            tangibleManifestation:
              "New buyers cannot tell how you are different from the rival, so they push much harder for discounts before signing.",
            measurableSignal: "8–12% more discount pressure on new deals",
            timeHorizon: "Over time · 1–2 quarters",
            earlyWarning:
              "Your sales team says prospects keep asking, 'Why shouldn't we just go with the cheaper option?'",
          },
        },
      },
      playbook: {
        leaderName: "Jeff Bezos",
        company: "Amazon",
        precedent:
          "Bezos made it a strict rule never to drop plans just because a rival launched something loud. Whenever a competitor made headlines, his teams still had to prove real customer demand in writing before moving a single person off existing priorities.",
        bookTitle: "Good Strategy Bad Strategy",
        bookAuthor: "Richard Rumelt",
        principleName: "Stay Focused on Your Real Problem",
        bookQuote:
          "Good strategy is about saying no to distractions so your best effort goes where it actually counts.",
      },
      counterMeasure: {
        actionProtocol:
          "Set a 3-day cool-off rule after any competitor launch. Don't change active work until you hear real customers ask for it.",
        exactScript:
          "I jumped too fast on that competitor announcement and pulled you off the right track. Please keep going with our quality fixes this week. Let's take 20 minutes next Tuesday to check if our own customers actually want this—and if they do, we'll plan it properly next month instead of rushing.",
        deliveryChannel: "Send in your team chat today, then do a quick 5-minute check-in",
      },
    },
  },
  {
    id: "late-night-slack-query",
    label: "Late-Night Work Message",
    decision:
      "At 11:40 PM on Sunday, I dropped a quick 'Any idea why repeat orders dipped last month?' message in our leadership WhatsApp/Slack group without saying it could wait until Monday.",
    diagnosis: {
      decisionSummary: "Late-Night Work Message",
      rippleEffect: {
        leader: {
          firstOrderRelief:
            "Getting the nagging thought out of your head before bed feels good and helps you relax for the night.",
          latentDebt:
            "Because you are the boss, your casual question lands like an urgent alarm—quietly burning out the exact dependable people you count on most.",
        },
        team: {
          agencyImpact:
            "Good managers start feeling judged on how fast they reply at midnight instead of how deeply they solve problems.",
          operationalExhaust:
            "Two or three leads stay up pulling numbers separately on Sunday night, duplicating the same work and walking into Monday already drained.",
        },
        customer: {
          experienceBleed:
            "Customer-facing staff get dragged into Monday morning fire drills to explain numbers, pulling them away from live orders and customer follow-ups.",
          brandPerception:
            "When the team feels tense and rushed internally, that nervous energy spills straight into how they talk to customers.",
        },
      },
      tangibleOutcomes: {
        leader: {
          fromFirstOrderRelief: {
            intangibleAnchor: "Fast Morning Answers",
            tangibleManifestation:
              "You wake up Monday to several long replies and spreadsheets before 8:00 AM, making it feel like everyone is super responsive.",
            measurableSignal: "3+ team replies before 8:00 AM Monday",
            timeHorizon: "Right away · Overnight",
            earlyWarning:
              "The same loyal managers keep replying to your late-night messages within 15 minutes.",
          },
          fromLatentDebt: {
            intangibleAnchor: "Quiet Burnout of Key People",
            tangibleManifestation:
              "Your hardest-working managers start saving their energy for your sudden messages instead of bringing fresh ideas, and eventually start looking for calmer jobs.",
            measurableSignal: "Higher risk of losing 1–2 key leads this year",
            timeHorizon: "Over time · 2–3 quarters",
            earlyWarning:
              "Your best people stop speaking up early with ideas and only answer what you directly ask.",
          },
        },
        team: {
          fromAgencyImpact: {
            intangibleAnchor: "Rushed, Half-Baked Answers",
            tangibleManifestation:
              "Managers fire off quick guesses Sunday night just to look responsive, leading to a messy Monday meeting correcting wrong numbers.",
            measurableSignal: "1–2 hours wasted Monday fixing rushed data",
            timeHorizon: "Right away · 1–3 days",
            earlyWarning:
              "Replies start with 'Quick guess from my phone—will check properly tomorrow.'",
          },
          fromOperationalExhaust: {
            intangibleAnchor: "Repeated Late-Night Work",
            tangibleManifestation:
              "Sales, operations, and finance all pull separate reports without coordinating, burning 6–8 senior hours and delaying Monday's actual work.",
            measurableSignal: "6–8 senior hours lost to duplicate work",
            timeHorizon: "Soon · 1–2 weeks",
            earlyWarning:
              "Three people share slightly different versions of the same report on Monday morning.",
          },
        },
        customer: {
          fromExperienceBleed: {
            intangibleAnchor: "Delayed Client Follow-Ups",
            tangibleManifestation:
              "Account managers push back customer calls on Monday morning to prepare internal explanations for you, slowing down live deals and support.",
            measurableSignal: "2–4 day delay on active customer follow-ups",
            timeHorizon: "Soon · 1–2 weeks",
            earlyWarning:
              "Team calendars fill up with last-minute internal review calls that bump customer meetings.",
          },
          fromBrandPerception: {
            intangibleAnchor: "Nervous Customer Check-Ins",
            tangibleManifestation:
              "Reps call happy customers nervously asking if everything is okay, making the business seem rattled instead of steady and confident.",
            measurableSignal: "More awkward renewal and repeat-order calls",
            timeHorizon: "Over time · 1–2 quarters",
            earlyWarning:
              "Clients ask your team if something is wrong inside the company after getting sudden extra check-ins.",
          },
        },
      },
      playbook: {
        leaderName: "Tobi Lütke",
        company: "Shopify",
        precedent:
          "Lütke realized that even a casual late-night note from the founder feels like an emergency order. He started scheduling non-urgent messages for morning and marking casual ideas clearly as 'no rush' so his team could actually switch off and think clearly.",
        bookTitle: "A World Without Email",
        bookAuthor: "Cal Newport",
        principleName: "Don't Confuse Fast Replies with Good Work",
        bookQuote:
          "Always-on messaging keeps a team in constant low-level stress, where looking busy replaces doing real, thoughtful work.",
      },
      counterMeasure: {
        actionProtocol:
          "Write your late-night thoughts in a draft or schedule them for 9:00 AM, and start non-urgent messages with 'No rush—for our next meeting.'",
        exactScript:
          "Quick note on my Sunday night message—that was just a thought before bed, not an emergency, and I should have waited until Monday morning to send it. Please don't dig into reports after hours. Let's look at last month's numbers cleanly in our Wednesday meeting.",
        deliveryChannel: "Reply in the same group chat first thing Monday morning",
      },
    },
  },
  {
    id: "consecutive-cancelled-1-1s",
    label: "Skipping 1-on-1 Meetings",
    decision:
      "Cancelled my weekly 1-on-1 with my operations/engineering head three weeks in a row, ten minutes before the meeting, to take an investor coffee and handle a big customer issue.",
    diagnosis: {
      decisionSummary: "Repeatedly Skipping 1-on-1s",
      rippleEffect: {
        leader: {
          firstOrderRelief:
            "You free up time right now for loud outside demands like investors and big deals, which feels more urgent in the moment.",
          latentDebt:
            "Small problems that would have come up in a quiet 30-minute chat stay hidden until they grow into major surprises that eat up your whole week.",
        },
        team: {
          agencyImpact:
            "When a key manager gets bumped three times at the last minute, they quietly assume their work matters less to you than outside meetings.",
          operationalExhaust:
            "Decisions waiting on your input sit stuck for weeks, so the team either stalls or makes guesses in the dark.",
        },
        customer: {
          experienceBleed:
            "Because you and your delivery lead aren't in sync, promises made by sales don't match what the team can actually deliver on time.",
          brandPerception:
            "Customers start noticing gaps between what you promise to win the deal and what they experience after signing.",
        },
      },
      tangibleOutcomes: {
        leader: {
          fromFirstOrderRelief: {
            intangibleAnchor: "Short-Term Free Time",
            tangibleManifestation:
              "You get 90 extra minutes over three weeks for outside coffees and urgent sales calls, keeping you close to outside chatter.",
            measurableSignal: "1.5 hours freed up short-term",
            timeHorizon: "Right away · 1–3 weeks",
            earlyWarning:
              "Most of your calendar goes to outside people while regular check-ins with your own leaders disappear.",
          },
          fromLatentDebt: {
            intangibleAnchor: "Sudden Big Fires",
            tangibleManifestation:
              "A major delivery delay or a key resignation lands on your desk out of nowhere, costing you 10+ stressful hours to fix what a quick 1-on-1 would have spotted early.",
            measurableSignal: "10–15 hours spent firefighting per surprise",
            timeHorizon: "Soon · 30–60 days",
            earlyWarning:
              "You hear bad news from a customer or junior staff member before your own manager tells you.",
          },
        },
        team: {
          fromAgencyImpact: {
            intangibleAnchor: "Key Leader Checks Out",
            tangibleManifestation:
              "Your senior manager stops bringing honest advice to the table and quietly starts answering calls from other companies.",
            measurableSignal: "6+ months lost if you have to replace a key lead",
            timeHorizon: "Over time · 1–2 quarters",
            earlyWarning:
              "Their updates become short and polite, and they stop pushing back when they disagree with you.",
          },
          fromOperationalExhaust: {
            intangibleAnchor: "Work Stuck Waiting on You",
            tangibleManifestation:
              "Two hiring approvals and a supplier decision sit untouched for three weeks, leaving the team busy on small tasks while big goals stall.",
            measurableSignal: "2–3 week hold-up on key approvals",
            timeHorizon: "Soon · 2–6 weeks",
            earlyWarning:
              "Important tasks keep showing up as 'Waiting for founder sign-off' week after week.",
          },
        },
        customer: {
          fromExperienceBleed: {
            intangibleAnchor: "Missed Delivery Dates",
            tangibleManifestation:
              "A big order or rollout promised by sales slips by 3–4 weeks because delivery limits were never talked through with your operations head.",
            measurableSignal: "3–4 week slip on key customer timelines",
            timeHorizon: "Soon · 30–60 days",
            earlyWarning:
              "Clients start asking for weekly progress calls because delivery dates keep moving.",
          },
          fromBrandPerception: {
            intangibleAnchor: "Lost Trust on Promises",
            tangibleManifestation:
              "Happy clients hesitate to refer you or expand their orders because they aren't sure your delivery dates will hold.",
            measurableSignal: "10–15% drop in repeat or expansion orders",
            timeHorizon: "Over time · 1–2 quarters",
            earlyWarning:
              "Buyers start asking for strict penalty clauses or smaller trial orders before committing.",
          },
        },
      },
      playbook: {
        leaderName: "Ben Horowitz",
        company: "Opsware / a16z",
        precedent:
          "Horowitz treated the weekly 1-on-1 as the most valuable meeting in the company—owned by the manager, not the CEO. Even in tough fundraising crunches, he moved the time rather than cancelling, knowing that losing touch with key leaders is how founders get blindsided.",
        bookTitle: "High Output Management",
        bookAuthor: "Andy Grove",
        principleName: "One Hour That Lifts Two Weeks of Work",
        bookQuote:
          "A single good 1-on-1 conversation can improve the quality of a key manager's decisions for the next two weeks.",
      },
      counterMeasure: {
        actionProtocol:
          "Treat 1-on-1s with your direct leaders as 'move if needed, never cancel'—and if you must move one, send the new time right away.",
        exactScript:
          "Cancelling our 1-on-1 three weeks in a row—especially ten minutes before—was not okay on my part. Your work and our alignment are not lower priority than outside meetings. I've locked a 45-minute slot tomorrow afternoon that I won't move, and the whole time is yours for whatever you want to cover.",
        deliveryChannel: "Send a direct message or walk over right away with a confirmed time",
      },
    },
  },
  {
    id: "surprise-policy-mandate",
    label: "Surprise Office Rule",
    decision:
      "Announced a strict 4-day return-to-office rule starting next month in the last five minutes of our company meeting without telling department managers first.",
    diagnosis: {
      decisionSummary: "Sudden Office Rule Without Warning",
      rippleEffect: {
        leader: {
          firstOrderRelief:
            "You feel decisive and skip weeks of awkward back-and-forth by making one quick call.",
          latentDebt:
            "Because your managers found out at the exact same moment as everyone else, they can't back you up—leaving you alone to police the rule.",
        },
        team: {
          agencyImpact:
            "People feel blindsided about their daily lives and start wondering what other sudden rules might drop next—pushing strong performers to quietly update their resumes.",
          operationalExhaust:
            "Real work slows to a crawl for days as private chats light up with rumors and confused managers try to calm people down without having answers.",
        },
        customer: {
          experienceBleed:
            "Response times slow down and details fall through the cracks while experienced team members are distracted or start leaving.",
          brandPerception:
            "Word spreads fast in your industry and on review sites, making it harder and pricier to hire good people later.",
        },
      },
      tangibleOutcomes: {
        leader: {
          fromFirstOrderRelief: {
            intangibleAnchor: "No Debate Up Front",
            tangibleManifestation:
              "You skip two weeks of tough leadership conversations and put a firm start date on the calendar right away.",
            measurableSignal: "2 weeks saved before announcing",
            timeHorizon: "Right away · 1–3 days",
            earlyWarning:
              "The company meeting ends in silence with zero questions—that is shock, not agreement.",
          },
          fromLatentDebt: {
            intangibleAnchor: "Every Exception Lands on You",
            tangibleManifestation:
              "Managers tell staff to take commute and family exception requests straight to you, pulling you into dozens of awkward one-off negotiations.",
            measurableSignal: "8–12 hours/month handling individual exceptions",
            timeHorizon: "Soon · 2–6 weeks",
            earlyWarning:
              "Managers tell their teams, 'I just found out too—you'll have to ask the founder.'",
          },
        },
        team: {
          fromAgencyImpact: {
            intangibleAnchor: "Best People Quietly Look Elsewhere",
            tangibleManifestation:
              "Your most capable people—who have the easiest time finding other offers—start interviewing within two weeks and resign before the quarter ends.",
            measurableSignal: "10–15% higher unwanted staff exits over 6 months",
            timeHorizon: "Over time · 1–2 quarters",
            earlyWarning:
              "Top performers suddenly take random mid-week leave days or go quiet in team discussions.",
          },
          fromOperationalExhaust: {
            intangibleAnchor: "A Full Week of Lost Focus",
            tangibleManifestation:
              "Output drops noticeably for 5–7 working days while people vent in private chats and managers spend hours calming down their teams.",
            measurableSignal: "20–30% dip in weekly output for 2 weeks",
            timeHorizon: "Right away · 1–2 weeks",
            earlyWarning:
              "Routine deliverables slip while HR and manager inboxes fill up with questions.",
          },
        },
        customer: {
          fromExperienceBleed: {
            intangibleAnchor: "Slower Service & Messy Handoffs",
            tangibleManifestation:
              "When experienced support or operations staff quit or check out, response times get slower and customers have to repeat themselves to new faces.",
            measurableSignal: "30–40% slower customer reply times",
            timeHorizon: "Soon · 1–3 months",
            earlyWarning:
              "Regular customers complain that things feel disorganized or ask where their old point of contact went.",
          },
          fromBrandPerception: {
            intangibleAnchor: "Harder to Hire Strong Talent",
            tangibleManifestation:
              "Negative reviews about sudden top-down rules appear online, causing strong candidates to drop out or ask for higher pay to join.",
            measurableSignal: "15–20% fewer job offers accepted by top talent",
            timeHorizon: "Over time · 1–2 quarters",
            earlyWarning:
              "Job candidates bring up company culture and sudden policy changes during their first interview.",
          },
        },
      },
      playbook: {
        leaderName: "Brian Chesky",
        company: "Airbnb",
        precedent:
          "Whenever Chesky made big workplace changes at Airbnb, he always lined up his managers first, prepared clear answers for real-life edge cases, and gave people honest reasons and enough runway to adjust instead of dropping surprises.",
        bookTitle: "No Rules Rules",
        bookAuthor: "Reed Hastings & Erin Meyer",
        principleName: "Explain the Why Before Setting the Rule",
        bookQuote:
          "When leaders drop sudden rules without sharing context, they get reluctant obedience—and push away the independent thinkers they need most.",
      },
      counterMeasure: {
        actionProtocol:
          "Push the start date back by 30 days, sit down with your managers this week to work out fair exceptions, and explain the real business reason openly.",
        exactScript:
          "I want to be honest with everyone: dropping the office rule in the last five minutes of our meeting without talking to your managers first was the wrong way to handle something that affects your daily life. Our goal is better teamwork, not watching the clock. I'm pushing the start date back by 30 days and sitting with department leads this week so we can share clear guidelines and handle personal situations fairly.",
        deliveryChannel: "Talk to your managers first, then send a short video or clear message to everyone within 24 hours",
      },
    },
  },
  {
    id: "client-demo-takeover",
    label: "Taking Over a Client Pitch",
    decision:
      "Stepped in 15 minutes before an important client pitch, changed my manager's slides, and talked over them during the main presentation.",
    diagnosis: {
      decisionSummary: "Taking Over a Client Pitch",
      rippleEffect: {
        leader: {
          firstOrderRelief:
            "You calm your own nerves in the moment because you are holding the mic and making sure the pitch goes your way.",
          latentDebt:
            "You quietly train your team to wait for you to rescue every big moment—which traps you in daily work and stops the business from growing past you.",
        },
        team: {
          agencyImpact:
            "Your manager walks away feeling like a slide-maker instead of a real leader, so they stop taking bold ownership next time.",
          operationalExhaust:
            "Before future meetings, the team wastes hours trying to guess what you might change at the last minute instead of focusing on the client.",
        },
        customer: {
          experienceBleed:
            "The client notices the awkward handoff and wonders if your team is really aligned or if the person presenting actually knows the product.",
          brandPerception:
            "The buyer sees a one-person show that depends entirely on the founder, rather than a strong, reliable company with capable leaders.",
        },
      },
      tangibleOutcomes: {
        leader: {
          fromFirstOrderRelief: {
            intangibleAnchor: "You Control Today's Pitch",
            tangibleManifestation:
              "You steer today's 45-minute call smoothly and avoid any awkward stumble in front of the client.",
            measurableSignal: "1 meeting saved today · 0 leader growth built",
            timeHorizon: "Right away · Same day",
            earlyWarning:
              "You hang up feeling relieved while your manager barely spoke for the last 20 minutes.",
          },
          fromLatentDebt: {
            intangibleAnchor: "Every Big Deal Waits on You",
            tangibleManifestation:
              "Your sales and client teams start booking every important pitch around your personal calendar, capping how many deals the company can close each month.",
            measurableSignal: "+4–6 hours/week added to your own pitch calendar",
            timeHorizon: "Soon · 30–60 days",
            earlyWarning:
              "Team members keep adding you as 'Required' on routine client calls you used to leave to them.",
          },
        },
        team: {
          fromAgencyImpact: {
            intangibleAnchor: "Manager Stops Making Calls",
            tangibleManifestation:
              "Your manager stops taking initiative on client emails, pricing tweaks, and proposals, and starts asking for your approval on small things.",
            measurableSignal: "2–3x more 'Can you check this?' pings each week",
            timeHorizon: "Soon · 2–6 weeks",
            earlyWarning:
              "They start opening prep chats with 'How do you want me to say this?' instead of bringing their own plan.",
          },
          fromOperationalExhaust: {
            intangibleAnchor: "Extra Prep & Wasted Rework",
            tangibleManifestation:
              "Your team spends an extra half-day making backup slides and over-editing decks just to avoid another last-minute rewrite.",
            measurableSignal: "+3–5 hours of rework per big client pitch",
            timeHorizon: "Soon · 2–4 weeks",
            earlyWarning:
              "Decks stop being shared early because the team expects you to redo them on the morning of the call anyway.",
          },
        },
        customer: {
          fromExperienceBleed: {
            intangibleAnchor: "Extra Doubts Slow the Deal",
            tangibleManifestation:
              "The buyer asks for an extra follow-up call with your technical or delivery team just to be sure the people running their account actually know their stuff.",
            measurableSignal: "+10–14 days added to closing the deal",
            timeHorizon: "Soon · 2–4 weeks",
            earlyWarning:
              "After the meeting, the client emails only you and skips replying to your manager.",
          },
          fromBrandPerception: {
            intangibleAnchor: "Buyer Worries About Founder Dependency",
            tangibleManifestation:
              "Bigger clients hesitate to sign long-term contracts because they worry the service will drop the moment you get busy elsewhere.",
            measurableSignal: "Smaller trial deals instead of long-term contracts",
            timeHorizon: "Over time · 1–2 quarters",
            earlyWarning:
              "Clients ask, 'Once we sign, will you still be involved, or who is actually running our account?'",
          },
        },
      },
      playbook: {
        leaderName: "Satya Nadella",
        company: "Microsoft",
        precedent:
          "Nadella broke Microsoft's old habit of senior bosses taking over presentations and putting managers on the spot. Instead, he made leaders ask 'How can I help?' ahead of time and let the person who prepared the work own the room.",
        bookTitle: "Multipliers",
        bookAuthor: "Liz Wiseman",
        principleName: "Don't Rescue the Room",
        bookQuote:
          "When a leader swoops in at the last minute to save a presentation, they don't just take the mic—they quietly shrink the confidence of the people around them.",
      },
      counterMeasure: {
        actionProtocol:
          "Give all your feedback at least 48 hours before a client call. Once the meeting starts, let your manager lead and pass questions back to them.",
        exactScript:
          "I owe you an apology for jumping in like that today—that was my own nerves about the deal, not a doubt in you. Let's reset. For our next client meeting, I'll share any feedback two days early, and on the call I'll follow your lead. If a detailed question comes to me, I'll pass it straight to you so the client sees you as the person in charge.",
        deliveryChannel: "A quick 1-on-1 chat or voice note before the end of the day",
      },
    },
  },
];

export const DEFAULT_SCENARIO = TEST_SCENARIOS[4]; // Taking Over a Client Pitch
