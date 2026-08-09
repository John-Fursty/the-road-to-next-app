import { getTranslations } from "next-intl/server";
import {
  Body,
  Button,
  Container,
  Head,
  Html,
  Section,
  Tailwind,
  Text,
} from "react-email";

type EmailPasswordResetProps = {
  toName: string;
  url: string;
};

const EmailPasswordReset = async ({ toName, url }: EmailPasswordResetProps) => {
  const t = await getTranslations("EmailPasswordReset");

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
              <Button
                href={url}
                className="bg-black rounded text-white p-2 m-2"
              >
                {t("ButtonLabel")}
              </Button>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

// EmailPasswordReset.PreviewProps = {
//     toName: "Volynets Yan",
//     url: ""
// }

export default EmailPasswordReset;
