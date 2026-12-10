CREATE OR REPLACE FUNCTION public.is_disposable_email(p_email text)
RETURNS boolean LANGUAGE sql IMMUTABLE SET search_path = public AS $$
  SELECT lower(split_part(trim(p_email), '@', 2)) = ANY (ARRAY[
    'euploading.com','mailinator.com','guerrillamail.com','guerrillamail.net','sharklasers.com','10minutemail.com','10minutemail.net','tempmail.com','temp-mail.org','temp-mail.io','tempmail.net','tempmailo.com','throwawaymail.com','yopmail.com','yopmail.net','trashmail.com','getnada.com','nada.email','dispostable.com','maildrop.cc','mintemail.com','fakeinbox.com','emailondeck.com','mohmal.com','mailnesia.com','tempail.com','tempr.email','discard.email','spamgourmet.com','mailcatch.com','moakt.com','burnermail.io','inboxkitten.com','1secmail.com','1secmail.net','1secmail.org','mail.tm','emailfake.com','fakemail.net','tmpmail.org','tmpmail.net','mytemp.email','luxusmail.org','minuteinbox.com','spambox.us','grr.la','pokemail.net','byom.de','dropmail.me','10mail.org','emltmp.com','tmail.ws','mailpoof.com','harakirimail.com','owlymail.com','crazymailing.com'
  ]);
$$;

DROP POLICY IF EXISTS anyone_can_request_access ON public.access_requests;
CREATE POLICY anyone_can_request_access ON public.access_requests
FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(trim(name)) BETWEEN 1 AND 100
  AND char_length(email) <= 255
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND NOT public.is_disposable_email(email)
);