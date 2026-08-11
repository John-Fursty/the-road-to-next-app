import { getTranslations } from "next-intl/server";
import {
  Body,
  Container,
  Head,
  Html,
  Section,
  Tailwind,
  Text,
} from "react-email";

type EmailPasswVerificationProps = {
  toName: string;
  code: string;
};

const EmailVerification = async ({
  toName,
  code,
}: EmailPasswVerificationProps) => {
  const t = await getTranslations("EmailVerification");

  return (
    <Html>
      <Head />
      <Tailwind>
        <Body className="font-sans m-8 text-center">
          <Container>
            <Section>
              <Text>
                `{t("FirstPartText")} {toName}, {t("SecondPartText")}`
              </Text>
            </Section>
            <Section>
              <Text className="bg-black rounded text-white p-2 m-2">
                {code}
              </Text>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

EmailVerification.PreviewProps = {
  toName: "Volynets Yan",
  code: "DSA123D",
} as EmailPasswVerificationProps;

export default EmailVerification;
