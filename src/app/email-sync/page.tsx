import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Email-Sync privacy policy",
    description: "What the Email-Sync app does with Google account data",
    robots: { index: false },
};

export default function EmailSyncPrivacy() {
    return (
        <article className="mx-auto max-w-2xl space-y-4 pt-16 leading-relaxed">
            <h1 className="text-3xl font-bold">Email-Sync privacy policy</h1>
            <p className="text-sm text-muted-foreground">Last updated: 30 December 2026</p>
            <p>
                Email-Sync is a personal tool by Kostas Vasilopoulos. It connects his own Google accounts to an AI
                assistant on his computer. It is not offered to the public.
            </p>
            <h2 className="pt-4 text-xl font-semibold">What it accesses</h2>
            <p>
                With the permission given at sign-in, it can read and change Gmail, Google Calendar, Contacts, Drive
                (including Docs, Sheets and Slides) and Tasks. It does this only to carry out what the account owner
                asks for.
            </p>
            <h2 className="pt-4 text-xl font-semibold">Where the data goes</h2>
            <p>
                The app runs on the owner&apos;s computer and has no server of its own. Sign-in tokens are stored on
                that computer. The content needed for a request is passed to the AI assistant the owner uses (Claude,
                by Anthropic), which handles it under its own terms. Data is not sold, used for advertising or shared
                with anyone else.
            </p>
            <p>
                Use of information received from Google APIs follows the{" "}
                <a
                    className="underline"
                    href="https://developers.google.com/terms/api-services-user-data-policy"
                >
                    Google API Services User Data Policy
                </a>
                , including the Limited Use requirements.
            </p>
            <h2 className="pt-4 text-xl font-semibold">Removing access</h2>
            <p>
                Access can be withdrawn at any time in the{" "}
                <a className="underline" href="https://myaccount.google.com/connections">
                    Google account settings
                </a>
                . Removing an account from the app deletes its stored tokens.
            </p>
        </article>
    );
}
