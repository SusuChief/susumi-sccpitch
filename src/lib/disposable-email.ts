// Mirrors public.is_disposable_email in the database (the server-side enforcement).
export const DISPOSABLE_EMAIL_DOMAINS = new Set([
  "euploading.com","mailinator.com","guerrillamail.com","guerrillamail.net","sharklasers.com","10minutemail.com","10minutemail.net","tempmail.com","temp-mail.org","temp-mail.io","tempmail.net","tempmailo.com","throwawaymail.com","yopmail.com","yopmail.net","trashmail.com","getnada.com","nada.email","dispostable.com","maildrop.cc","mintemail.com","fakeinbox.com","emailondeck.com","mohmal.com","mailnesia.com","tempail.com","tempr.email","discard.email","spamgourmet.com","mailcatch.com","moakt.com","burnermail.io","inboxkitten.com","1secmail.com","1secmail.net","1secmail.org","mail.tm","emailfake.com","fakemail.net","tmpmail.org","tmpmail.net","mytemp.email","luxusmail.org","minuteinbox.com","spambox.us","grr.la","pokemail.net","byom.de","dropmail.me","10mail.org","emltmp.com","tmail.ws","mailpoof.com","harakirimail.com","owlymail.com","crazymailing.com",
]);

export const isDisposableEmail = (email: string): boolean =>
  DISPOSABLE_EMAIL_DOMAINS.has(email.trim().split("@")[1]?.toLowerCase() ?? "");
