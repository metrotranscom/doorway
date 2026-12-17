import { t } from "@bloom-housing/ui-components"
import Markdown from "markdown-to-jsx"
import { FaqCategory, FaqContent } from "../patterns/FrequentlyAskedQuestions"

export const getHousingBasicsContent = (): FaqContent => {
  const whatDoorwayDoes: FaqCategory = {
    title: t("doorwayHelp.whatDoorwayDoes"),
    faqs: [
      {
        question: t("doorwayHelp.whatDoorwayDoes.whatDoesDoorwayDo.question"),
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
            {t("doorwayHelp.whatDoorwayDoes.whatDoesDoorwayDo.answer")}
          </Markdown>
        ),
      },
      {
        question: t("doorwayHelp.whatDoorwayDoes.whatDoesNotDoorwayDo.question"),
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
            {t("doorwayHelp.whatDoorwayDoes.whatDoesNotDoorwayDo.answer")}
          </Markdown>
        ),
      },
      {
        question: t("doorwayHelp.whatDoorwayDoes.whatDoesAffordableMean.question"),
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
            {t("doorwayHelp.whatDoorwayDoes.whatDoesAffordableMean.answer")}
          </Markdown>
        ),
      },
    ],
  }

  const findingHousing: FaqCategory = {
    title: t("doorwayHelp.findingHousing"),
    faqs: [
      {
        question: t("doorwayHelp.findingHousing.howToSearch.question"),
        answer: (
          <Markdown
            options={{
              overrides: {
                ol: {
                  component: ({ children, ...props }) => (
                    <ol {...props} className="ml-5">
                      {children}
                    </ol>
                  ),
                },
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
            {t("doorwayHelp.findingHousing.howToSearch.answer")}
          </Markdown>
        ),
      },
    ],
  }
  const applyingForHousing: FaqCategory = {
    title: t("doorwayHelp.applyingForHousing"),
    faqs: [
      {
        question: t("doorwayHelp.applyingForHousing.howToApply.question"),
        answer: (
          <Markdown
            options={{
              overrides: {
                ol: {
                  component: ({ children, ...props }) => (
                    <ol {...props} className="ml-5">
                      {children}
                    </ol>
                  ),
                },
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
            {t("doorwayHelp.applyingForHousing.howToApply.answer")}
          </Markdown>
        ),
      },
      {
        question: t("doorwayHelp.applyingForHousing.whatQuestionsDoYouAsk.question"),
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
            {t("doorwayHelp.applyingForHousing.whatQuestionsDoYouAsk.answer")}
          </Markdown>
        ),
      },
      {
        question: t("doorwayHelp.applyingForHousing.howDoesIncomeAffect.question"),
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
            {t("doorwayHelp.applyingForHousing.howDoesIncomeAffect.answer")}
          </Markdown>
        ),
      },
      {
        question: t("doorwayHelp.applyingForHousing.howToUpdateApplication.question"),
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
            {t("doorwayHelp.applyingForHousing.howToUpdateApplication.answer")}
          </Markdown>
        ),
      },
      {
        question: t("doorwayHelp.applyingForHousing.howDoLotteriesWork.question"),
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
            {t("doorwayHelp.applyingForHousing.howDoLotteriesWork.answer")}
          </Markdown>
        ),
      },
      {
        question: t("doorwayHelp.applyingForHousing.howToKnowApplicationReceived.question"),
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
            {t("doorwayHelp.applyingForHousing.howToKnowApplicationReceived.answer")}
          </Markdown>
        ),
      },
      {
        question: t("doorwayHelp.applyingForHousing.howToImproveChances.question"),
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
            {t("doorwayHelp.applyingForHousing.howToImproveChances.answer")}
          </Markdown>
        ),
      },
    ],
  }
  const haveTechnicalChallenges: FaqCategory = {
    title: t("doorwayHelp.haveTechnicalChallenges"),
    faqs: [
      {
        question: t("doorwayHelp.haveTechnicalChallenges.howToResetPassword.question"),
        answer: (
          <Markdown
            options={{
              overrides: {
                ol: {
                  component: ({ children, ...props }) => (
                    <ol {...props} className="ml-5">
                      {children}
                    </ol>
                  ),
                },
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
            {t("doorwayHelp.haveTechnicalChallenges.howToResetPassword.answer")}
          </Markdown>
        ),
      },
      {
        question: t("doorwayHelp.haveTechnicalChallenges.whatToDoIfTechnicalProblems.question"),
        answer: (
          <Markdown
            options={{
              overrides: {
                ol: {
                  component: ({ children, ...props }) => (
                    <ol {...props} className="ml-5">
                      {children}
                    </ol>
                  ),
                },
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
            {t("doorwayHelp.haveTechnicalChallenges.whatToDoIfTechnicalProblems.answer")}
          </Markdown>
        ),
      },
    ],
  }
  const afterYouApply: FaqCategory = {
    title: t("doorwayHelp.afterYouApply"),
    faqs: [
      {
        question: t("doorwayHelp.afterYouApply.whatHappensAfterIApply.question"),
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
            {t("doorwayHelp.afterYouApply.whatHappensAfterIApply.answer")}
          </Markdown>
        ),
      },
      {
        question: t("doorwayHelp.afterYouApply.whatIdentificationIsNeeded.question"),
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
            {t("doorwayHelp.afterYouApply.whatIdentificationIsNeeded.answer")}
          </Markdown>
        ),
      },
      {
        question: t("doorwayHelp.afterYouApply.whatOtherPaperwork.question"),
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
            {t("doorwayHelp.afterYouApply.whatOtherPaperwork.answer")}
          </Markdown>
        ),
      },
      {
        question: t("doorwayHelp.afterYouApply.howToKeepAUnit.question"),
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
            {t("doorwayHelp.afterYouApply.howToKeepAUnit.answer")}
          </Markdown>
        ),
      },
    ],
  }

  return {
    categories: [
      whatDoorwayDoes,
      findingHousing,
      applyingForHousing,
      haveTechnicalChallenges,
      afterYouApply,
    ],
  }
}
