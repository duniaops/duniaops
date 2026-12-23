---
title: "Your Software Is ‘90% Done’. Is It Ready to Launch?"
description: "Is your stalled software ready to launch? Use a worked booking example to check what works end to end, what blocks a pilot and what to fix first."
published: "2026-12-23"
category: "project-rescue"
tags:
  - "Software Project Rescue"
  - "Release Readiness"
  - "Booking Software"
image: "/assets/blog/your-software-is-90-percent-done-is-it-ready-to-launch-1200x630.jpg"
imageAlt: "A venue manager and software engineer comparing a reservation across a laptop, phone and booking planner"
draft: false
---

The development team says your booking system is 90% done. In the demo, a
customer picks a time and sees a confirmation. Then the venue manager opens
the staff calendar and the reservation is missing. If you opened the system
to customers tomorrow, someone could turn up for a booking the venue could
not honour.

If you are deciding whether to fund another round of development, start with
one transaction the business needs to trust. Watch a customer complete it,
follow the resulting record into the staff's day-to-day work, and see what
happens when the process fails. Those checks give you something concrete to
base a launch decision on.

## Define one booking the business can honour

Imagine a venue preparing its first online booking pilot. It wants invited
customers to reserve one room on weekday afternoons. Customers can already
book that room by phone, so staff and the website need to work from the same
availability. The venue can leave online payments and automated rescheduling
for a later release if staff can handle those steps and customers know what
to expect.

Agree what counts as a completed booking. In this example, the customer
chooses an available slot, receives a reference and can see that the booking
is confirmed. Staff can find the same reference, room and time. The slot is
then unavailable to other customers. If staff take a booking by phone first,
the online calendar must reflect it before anyone else can book the slot.

![Online and phone bookings reserve a slot from shared availability and save one reference before the customer receives confirmation and staff see the same booking details](/assets/blog/rescue-booking-confirmation-flow.svg)

*Both channels reserve from the same availability before a confirmation is issued.*

Ask for the version proposed for release to be deployed to a test environment
with test data. Have a staff member run through it with their normal role and
record the booking reference they see on both sides. If the team cannot set
up that environment or reproduce the demo, record what is missing before
estimating the remaining work.

## Try the failures that would cost the venue a booking

The routine booking shows whether the flow works once. These checks show
whether staff and customers can trust it when something goes wrong.

| Test with sample bookings | Evidence to look for |
| --- | --- |
| Two customers try to book the last slot at the same time. | Only one gets a confirmed reservation. The other sees that the slot is unavailable. Staff see one booking for that room and time. |
| A customer retries after the confirmation screen times out. | The customer can recover the status of the original booking. Staff see a single reservation and can find it by reference. |
| The confirmation email fails after the reservation is saved. | The booking still appears in the staff calendar. Staff can find the failed notification and contact the customer without taking the slot again. |
| A release breaks the booking screen after customers have booked. | The team can stop new online bookings, switch to the agreed fallback and reconcile reservations already accepted. |

For each check, write down what happened, who owns the fix and what evidence
would close it. In the last example, practising a rollback should include
checking the bookings taken since the release. Customers still expect the
bookings you confirmed before the rollback. General guidance
on running a live service also covers support, availability and monitoring.
[GOV.UK Service Manual](https://www.gov.uk/service-manual/agile-delivery/how-the-live-phase-works#other-things-to-consider-before-you-move-into-live)

## Decide between a pilot, a wider launch and more work

**Run a limited pilot** when the booking checks pass for the room, times and
customers in scope. Name the person who will reconcile reservations and the
person who can pause new bookings. Agree a stop condition in advance. For this
venue, a confirmed reservation missing from the staff calendar would be enough
to pause the pilot and establish what happened.

**Plan a wider launch** when you have evidence for the extra situations it
introduces. Opening bookings for several rooms, for instance, may add shared
equipment or staffing constraints. Define how the team will handle those
cases, test them and agree who will support the larger service.

**Fix a specific blocker first** when you can reproduce a failure that would
affect the first customers. If the final slot can be booked twice, ask for a
proposal to resolve that problem and repeat the same test. If the test could
not be run, make obtaining the missing evidence the next milestone. That
gives the team a concrete result to show before you approve a larger scope.

## Get a second opinion on the launch decision

If the evidence is still unclear, tell us what the software needs to do on
its first day, what the team can demonstrate today and which decision you
need to make. DuniaOps's Project Rescue Assessment reviews one agreed critical
journey and gives you written findings, prioritised risks and recovery
options. You can use those findings to agree the first release or the work
needed before it. [Discuss a Project Rescue Assessment](/services/software-project-rescue#assessment)

See the assessment scope, fee and what a written review includes.
[Project Rescue Assessment cost guide](/blog/software-project-rescue-assessment-cost-uk)
