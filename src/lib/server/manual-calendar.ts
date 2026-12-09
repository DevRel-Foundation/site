/**
 * Meetings added by hand, for when the LFX iCal feed (LFX_FEED_URL) leaves out
 * a meeting that the LFX calendar does show.
 *
 * Each VEVENT's UID must be the LFX meeting ID. As soon as the LFX feed contains
 * an event with the same UID, the feed's copy is used and the one here is ignored,
 * so entries can be removed once LFX publishes them.
 *
 * Times are in UTC (Z). 14:00 Madrid time is 13:00Z in winter (CET).
 */
export const MANUAL_CALENDAR_ICS = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//DevRel Foundation//Manual meetings//EN
BEGIN:VEVENT
UID:93552256608
SUMMARY:DevRel Foundation community calls (bi-weekly)
DTSTART:20261209T130000Z
DTEND:20261209T140000Z
RRULE:FREQ=WEEKLY;INTERVAL=2;BYDAY=WE
RDATE:20261216T130000Z
EXDATE:20261223T130000Z
DESCRIPTION:An open\\, participatory session where everyone is encouraged to ask questions\\, share ideas\\, provide feedback\\, and discuss topics that matter to the community. Add your topics or questions to the shared agenda before the meeting.
URL;VALUE=URI:https://zoom-lfx.platform.linuxfoundation.org/meeting/93552256608?password=a70b2fe8-9bc6-43c8-a3b5-f70fb214315b
LOCATION:https://zoom-lfx.platform.linuxfoundation.org/meeting/93552256608?password=a70b2fe8-9bc6-43c8-a3b5-f70fb214315b
END:VEVENT
END:VCALENDAR
`;
