# Dental Practice Launch Pack

> **Open Playbook Blueprint** (v1) · [Interactive Web View](https://growthautomations.com/strategies/dental-launch-pack) · [Install in 1 Click on a Free Growth Hub Slot](https://growthautomations.com/start?pack=dental-launch-pack)

Built for independent family dental practices to answer evening new-patient scheduling requests smoothly while keeping strict privacy boundaries: public forms collect only general callback contact details, never medical history or protected health information.

## The 4-Lane Playbook Map

### Customer Lane

- **Local family requests a general front-desk callback**
  - Why: Captures non-clinical contact and preferred call time with clear privacy guardrails.
  - Uses: Front-desk scheduling callback request, Quick new-patient office question
- **Prospective patient picks a 10-min front-desk call window**
  - Why: Lets busy parents speak with the front desk without playing voicemail tag.
  - Uses: 10-minute front-desk welcome call

### Automatic Lane

- **Every new request opens under New**
  - Why: Nothing sits buried in missed calls, texts, or a messy inbox.
  - Uses: General Scheduling Inquiries
- **Two calm non-clinical scheduling reminders send automatically**
  - Why: Helps busy families connect with the front desk and stops immediately on reply.
  - Uses: Non-clinical scheduling callback follow-up

### Owner & Team Lane

- **Front desk calls back and moves inquiry to Reached Out**
  - Why: Starts a polite non-clinical follow-up if the first call goes to voicemail.
  - Uses: Moving an inquiry to Reached Out starts scheduling follow-up
- **Complete secure handoff into the practice's clinical PMS**
  - Why: Keeps medical intake, charts, and 6-month recall inside clinical software.
  - Uses: Moving an inquiry to Booked in Office PMS starts handoff checklist, Front-desk PMS handoff checklist
- **Share warm preventive tips and real team introductions weekly**
  - Why: Eases dental anxiety and builds neighborhood familiarity.
  - Uses: Weekly posting times

## Forms

### Front-desk scheduling callback request

General non-clinical callback request only. Never ask for medical history, symptoms, or insurance IDs.

| Field | Key | Type | Required |
|---|---|---|---|
| Your name | `name` | text | Yes |
| Phone number | `phone` | tel | Yes |
| Email address | `email` | email | Yes |
| Who are you inquiring for? | `patient_status` | select | Yes |
| Best time for our front desk to call | `preferred_time` | select | Yes |
| General scheduling preference (no medical history or PHI) | `general_note` | textarea | No |

### Quick new-patient office question

Non-clinical callback request for general office and scheduling questions.

| Field | Key | Type | Required |
|---|---|---|---|
| Your name | `name` | text | Yes |
| Phone number | `phone` | tel | Yes |
| Preferred callback window | `preferred_time` | select | No |

## Booking Types

- **10-minute front-desk welcome call** (10 min) — Pick a convenient 10-minute window for our front desk to answer general office questions and reserve your visit inside our practice schedule.

## Pipelines & Stages

### General Scheduling Inquiries

| Order | Stage | Probability |
|---|---|---|
| 1 | New Callback Request | 15% |
| 2 | Voicemail or Reached Out | 45% |
| 3 | Booked in Office PMS | 100% |

## Automated Follow-Up Emails

### Non-clinical scheduling callback follow-up

Polite Day 1 and Day 4 front-desk check-in containing zero clinical details.

#### Email 1 — Day 1
**Subject:** Checking in from the front desk — {{businessName}}

```text
Hi {{firstName|there}},

Thank you for reaching out to {{businessName}}. We tried giving you a quick call and wanted to share our direct front-desk number ({{businessPhone}}) whenever you have a free minute.

Warmly,
The Front Desk Team at {{businessName}}
```

#### Email 2 — Day 4
**Subject:** Still looking to find a convenient visit time?

```text
Hi {{firstName|there}},

One quick note from {{businessName}} — we are happy to answer general questions about office hours, first visits, or scheduling whenever it is convenient. Reply with scheduling preferences only (please no medical details) or call {{businessPhone}}.

Warmly,
{{businessName}}
```

## Stage Automations

- **Moving an inquiry to Reached Out starts scheduling follow-up:** At stage **Voicemail or Reached Out**, start **Non-clinical scheduling callback follow-up**.
- **Moving an inquiry to Booked in Office PMS starts handoff checklist:** At stage **Booked in Office PMS**, start **Front-desk PMS handoff checklist**.

## Team Checklists

### Front-desk PMS handoff checklist

| Day | Task | Details |
|---|---|---|
| Day 0 | Send secure clinical intake link from the office HIPAA-compliant PMS | Keeps all health history and insurance records strictly inside clinical software. |
| Day 1 | Confirm directions, parking info, and recall reminders are active in PMS | Makes a new family's first visit calm and effortless. |

## Weekly Social Posting Schedule

### Weekly posting times

| Day | Time | Networks |
|---|---|---|
| Tuesday | 09:00 | facebook, instagram |
| Thursday | 11:30 | facebook, instagram |
| Saturday | 09:30 | facebook |

## Setup Details Needed Before Launch

- **What is your dental practice called?** — Shown as the sender on your follow-up emails.
- **Front-desk phone number for scheduling** — Printed in your emails so customers can call instead of replying.
- **Office street address for directions and email footer** — Emails to customers must show a postal address.
- **City**
- **Office hours** — For example: Mon to Thu, 8 to 5; Fri, 8 to 2.

## Launch Checklist

- [ ] **Check your practice name, front-desk phone, and office address** — These appear in your general scheduling follow-up notes.
- [ ] **Set up the email address your front-desk emails come from** — Scheduling follow-ups stay paused until a sending address is verified.
- [ ] **Confirm the no-PHI privacy reminder appears beside your website form** — Keep public website forms strictly for general scheduling callbacks.
- [ ] **Read the two non-clinical front-desk check-in emails** — Confirm they match your office tone before turning them on.
- [ ] **Turn the scheduling callback follow-up on** — Once on, missed front-desk calls get a gentle follow-up automatically.

---

[Install **Dental Practice Launch Pack** in 1 click on a free Growth Hub Slot](https://growthautomations.com/start?pack=dental-launch-pack).
