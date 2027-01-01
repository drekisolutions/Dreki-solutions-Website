export const giveawayEmail = "brett@dreki-solutions.com";

export const giveawaySchedule = {
  openLabel: "Tuesday, Dec 22, 2026",
  closeLabel: "Thursday, Dec 31, 2026 at 11:59 PM ET",
  winnerLabel: "Saturday, Jan 2, 2027",
  scholarshipLabel: "Friday, Jan 15, 2027",
} as const;

export const businessAddress =
  "13174 Hill Highway, Manitou Beach, Michigan 49253";

export const giveawayMessages = {
  notConnected:
    `The entry form is not connected yet. Email ${giveawayEmail} with the same details and we will record your entry.`,
  sendFailed:
    `We could not send your entry. Your details are still here. Try again, or email ${giveawayEmail}.`,
  checkFields: "Check every required field and try again.",
  notAccepted: "We could not accept this entry.",
  notOpen: `Entries open ${giveawaySchedule.openLabel}.`,
  closed: `Entries are closed. The window ended ${giveawaySchedule.closeLabel}.`,
  receivedTitle: "Your entry is in.",
  receivedBody: `We will review qualified entries after ${giveawaySchedule.closeLabel}. The winner is announced ${giveawaySchedule.winnerLabel}. If you are not selected, the $600 runner-up scholarship stays open through ${giveawaySchedule.scholarshipLabel}.`,
} as const;
