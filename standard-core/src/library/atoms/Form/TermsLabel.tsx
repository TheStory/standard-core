import { Link } from "../Link";
import { useLocale, useTranslations } from "next-intl";
import type { ReactNode } from "react";

export type PolicyLinkTarget = { path: string; language: string };

export type PolicyLinks = {
  privacyPolicy?: PolicyLinkTarget | null;
  cookiePolicy?: PolicyLinkTarget | null;
  shopTerms?: PolicyLinkTarget | null;
};

export function PolicyLink({
  policy,
  children,
  target,
  capitalize,
}: {
  policy?: PolicyLinkTarget | null;
  children: ReactNode;
  target?: string;
  capitalize?: boolean;
}) {
  const locale = useLocale();
  if (!policy) return children;

  const fallback = policy.language !== locale;
  const languageName = fallback
    ? new Intl.DisplayNames(locale, { type: "language" }).of(policy.language)
    : null;

  return (
    <Link
      href={policy.path}
      locale={fallback ? policy.language : undefined}
      hrefLang={policy.language}
      target={target}
      sx={capitalize ? { textTransform: "capitalize" } : undefined}
    >
      {children}
      {languageName ? ` (${languageName})` : ""}
    </Link>
  );
}

const TermsLabel = ({ policyLinks }: { policyLinks?: PolicyLinks }) => {
  const t = useTranslations("contact.form");

  return (
    <>
      {t.rich("terms.label", {
        linkPrivacy: (chunks) => (
          <PolicyLink policy={policyLinks?.privacyPolicy} capitalize>
            {chunks}
          </PolicyLink>
        ),
        linkCookies: (chunks) => (
          <PolicyLink policy={policyLinks?.cookiePolicy} capitalize>
            {chunks}
          </PolicyLink>
        ),
      })}
    </>
  );
};

export default TermsLabel;
