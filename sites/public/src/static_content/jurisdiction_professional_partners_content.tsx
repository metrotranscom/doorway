import { t } from "@bloom-housing/ui-components"
import { ContactCardProps } from "../components/shared/ContactCard"
import { FaqCategory, FaqContent } from "../patterns/FrequentlyAskedQuestions"
import Markdown from "markdown-to-jsx"

const hrefFormatter = (link: string, text = "", isEmail = false): string => {
  const href = isEmail ? `mailto:${link}` : link
  const content = text ? text : link

  return `<a className='lined' href='${href}' target='_blank'>${content}</a>`
}

export const getProfessionalPartnersContent = (): FaqContent => {
  const contactEmail = t("professionalPartners.contactEmail")
  const partnersEmail = t("professionalPartners.partnersEmail")
  const partnersSite = t("professionalPartners.partnersSite")

  const partners: FaqCategory = {
    title: "",
    faqs: [
      {
        question: t("professionalPartners.whatIsTheDoorwayPlatform.question"),
        answer: (
          <Markdown>
            {t("professionalPartners.whatIsTheDoorwayPlatform.answer", {
              partnersSite: hrefFormatter(partnersSite),
            })}
          </Markdown>
        ),
      },
      {
        question: t("professionalPartners.listDeedRestrictedRentalUnits.question"),
        answer: (
          <Markdown>
            {t("professionalPartners.listDeedRestrictedRentalUnits.answer", {
              contactEmail: hrefFormatter(contactEmail),
              partnersSite: hrefFormatter(partnersSite),
            })}
          </Markdown>
        ),
      },
      {
        question: t("professionalPartners.whatAreTheBenefits.question"),
        answer: (
          <Markdown
            options={{
              overrides: {
                ul: {
                  component: ({ children, ...props }) => (
                    <ul {...props} className="ml-5">
                      {children}
                    </ul>
                  ),
                },
              },
            }}
          >
            {t("professionalPartners.whatAreTheBenefits.answer")}
          </Markdown>
        ),
      },
      {
        question: t("professionalPartners.whatDoesItCost.question"),
        answer: (
          <>
            {t("professionalPartners.whatDoesItCost.answer")}
            <table>
              <thead>
                <tr>
                  <th scope="col">{t("professionalPartners.whatDoesItCost.answer.col1row1")}</th>
                  <th scope="col">{t("professionalPartners.whatDoesItCost.answer.col1row2")}</th>
                  <th scope="col">{t("professionalPartners.whatDoesItCost.answer.col1row3")}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{t("professionalPartners.whatDoesItCost.answer.col2row1")}</td>
                  <td>{t("professionalPartners.whatDoesItCost.answer.col2row2")}</td>
                  <td>{t("professionalPartners.whatDoesItCost.answer.col2row3")}</td>
                </tr>
                <tr>
                  <td>{t("professionalPartners.whatDoesItCost.answer.col3row1")}</td>
                  <td>{t("professionalPartners.whatDoesItCost.answer.col3row2")}</td>
                  <td>{t("professionalPartners.whatDoesItCost.answer.col3row3")}</td>
                </tr>
                <tr>
                  <td>{t("professionalPartners.whatDoesItCost.answer.col4row1")}</td>
                  <td>{t("professionalPartners.whatDoesItCost.answer.col4row2")}</td>
                  <td>{t("professionalPartners.whatDoesItCost.answer.col4row3")}</td>
                </tr>
                <tr>
                  <td>{t("professionalPartners.whatDoesItCost.answer.col5row1")}</td>
                  <td>{t("professionalPartners.whatDoesItCost.answer.col5row2")}</td>
                  <td>{t("professionalPartners.whatDoesItCost.answer.col5row3")}</td>
                </tr>
              </tbody>
            </table>
            {t("professionalPartners.whatDoesItCost.answer1")}
            <br></br>
            {t("professionalPartners.whatDoesItCost.answer2")}
          </>
        ),
      },
      {
        question: t("professionalPartners.whyDoWeNeedDoorway.question"),
        answer: <Markdown>{t("professionalPartners.whyDoWeNeedDoorway.answer")}</Markdown>,
      },
      {
        question: t("professionalPartners.howDoesListingWork.question"),
        answer: (
          <Markdown
            options={{
              overrides: {
                ul: {
                  component: ({ children, ...props }) => (
                    <ul {...props} className="ml-5">
                      {children}
                    </ul>
                  ),
                },
              },
            }}
          >
            {t("professionalPartners.howDoesListingWork.answer", {
              contactEmail: hrefFormatter(contactEmail),
              partnersEmail: hrefFormatter(partnersEmail),
              partnersSite: hrefFormatter(partnersSite),
            })}
          </Markdown>
        ),
      },
      {
        question: t("professionalPartners.roleOfCitiesAndCounties.question"),
        answer: (
          <Markdown>
            {t("professionalPartners.roleOfCitiesAndCounties.answer", {
              contactEmail: hrefFormatter(contactEmail),
            })}
          </Markdown>
        ),
      },
      {
        question: t("professionalPartners.benefitsToCitiesAndCounties.question"),
        answer: (
          <Markdown
            options={{
              overrides: {
                ul: {
                  component: ({ children, ...props }) => (
                    <ul {...props} className="ml-5">
                      {children}
                    </ul>
                  ),
                },
              },
            }}
          >
            {t("professionalPartners.benefitsToCitiesAndCounties.answer")}
          </Markdown>
        ),
      },
      {
        question: t("professionalPartners.getMoreInvolved.question"),
        answer: (
          <Markdown>
            {t("professionalPartners.getMoreInvolved.answer", {
              contactEmail: hrefFormatter(contactEmail),
            })}
          </Markdown>
        ),
      },
    ],
  }

  return {
    categories: [partners],
  }
}

export const getProfessionalPartnersContactContent = (): ContactCardProps => {
  const contactDescription = t("professionalPartners.contactDescription")
  const email = t("professionalPartners.contactEmail")
  const heading = t("footer.contact")

  return {
    address: undefined,
    contactDescription: contactDescription,
    contactInfo: undefined,
    email: email,
    heading: heading,
    hours: undefined,
    phone: undefined,
  }
}
