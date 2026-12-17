import { t } from "@bloom-housing/ui-components"
import Markdown from "markdown-to-jsx"
import ResourceCard from "../components/resources/ResourceCard"
import { ResourceCards } from "../components/resources/Resources"

export const getJurisdictionResourcesContent = (): ResourceCards | null => {
  return {
    resourceSections: [
      {
        sectionTitle: t("resources.immediateHousingTitle"),
        sectionSubtitle: t("resources.immediateHousingAssistanceHeader"),
        cardsWithTitles: [
          {
            title: t("counties.fullname.alameda"),
            cards: [
              <ResourceCard
                title={t("resources.immediate.alamedaBACS")}
                href="https://www.bayareacs.org/"
                content={t("resources.immediate.alamedaBACSinfo")}
              />,
              <ResourceCard
                title={t("resources.immediate.alamedaOD")}
                href="https://operationdignity.org/"
                content={t("resources.immediate.alamedaODinfo")}
              />,
            ],
          },
          {
            title: t("counties.fullname.contraCosta"),
            cards: [
              <ResourceCard
                title={t("resources.immediate.contraCostaCHS")}
                href="https://www.cchealth.org/services-and-programs/homeless-services"
                content={t("resources.immediate.contraCostaCHSinfo")}
              />,
            ],
          },
          {
            title: t("counties.fullname.marin"),
            cards: [
              <ResourceCard
                title={t("resources.immediate.marinMCRG")}
                href="https://www.marinhhs.org/resources/Housing"
                content={t("resources.immediate.marinMCRGinfo")}
              />,
            ],
          },
          {
            title: t("counties.fullname.napa"),
            cards: [
              <ResourceCard
                title={t("resources.immediate.napaNCHS")}
                href="https://www.countyofnapa.org/272/Homeless-Services"
                content={t("resources.immediate.napaNCHSinfo")}
              />,
            ],
          },
          {
            title: t("counties.fullname.sanFrancisco"),
            cards: [
              <ResourceCard
                title={t("resources.immediate.sfSFSG")}
                href="https://sfserviceguide.org/"
                content={t("resources.immediate.sfSFSGinfo")}
              />,
            ],
          },
          {
            title: t("counties.fullname.sanMateo"),
            cards: [
              <ResourceCard
                title={t("resources.immediate.sanMateoHS")}
                href="https://www.smcgov.org/hsa/core-service-agencies-emergency-safety-net-assistance"
                content={t("resources.immediate.sanMateoHSinfo")}
              />,
            ],
          },
          {
            title: t("counties.fullname.santaClara"),
            cards: [
              <ResourceCard
                title={t("resources.immediate.santaClaraOSH")}
                href="https://osh.sccgov.org/need-assistance"
                content={t("resources.immediate.santaClaraOSHinfo")}
              />,
              <ResourceCard
                title={t("resources.immediate.santaClaraHCC")}
                href="https://www.billwilsoncenter.org/services/all/here4you.html"
                content={t("resources.immediate.santaClaraHCCinfo")}
              />,
            ],
          },
          {
            title: t("counties.fullname.solano"),
            cards: [
              <ResourceCard
                title={t("resources.immediate.solanoHFS")}
                href="https://www.housingfirstsolano.org/get-help-2/"
                content={t("resources.immediate.solanoHFSinfo")}
              />,
            ],
          },
          {
            title: t("counties.fullname.sonoma"),
            cards: [
              <ResourceCard
                title={t("resources.immediate.sonomaHS")}
                href="https://sonomacounty.ca.gov/development-services/community-development-commission/divisions/homeless-services/get-help"
                content={t("resources.immediate.sonomaHSinfo")}
              />,
            ],
          },
        ],
      },
      {
        sectionTitle: t("resources.counseling.title"),
        sectionSubtitle: t("resources.counseling.header"),
        cardsWithTitles: [
          {
            title: t("resources.counseling.HUDtitle"),
            cards: [
              <ResourceCard
                title={t("resources.counseling.HUD")}
                href="https://www.hud.gov/stat/sfh/housing-counseling"
                content={t("resources.counseling.HUDinfo")}
              />,
            ],
          },
          {
            title: t("counties.fullname.alameda"),
            cards: [
              <ResourceCard
                title={t("resources.counseling.alamedaEden")}
                href="https://211alamedacounty.org/"
                content={t("resources.counseling.alamedaEdeninfo")}
              />,
            ],
          },
          {
            title: t("counties.fullname.sanFrancisco"),
            cards: [
              <ResourceCard
                title={t("resources.counseling.sfDAHLIA")}
                href="https://housing.sfgov.org/housing-counselors"
                content={t("resources.counseling.sfDAHLIAinfo")}
              />,
            ],
          },
          {
            title: t("counties.fullname.sanMateo"),
            cards: [
              <ResourceCard
                title={t("resources.counseling.sanMateoHC")}
                href="https://www.housingchoices.org/"
                content={t("resources.counseling.sanMateoHCinfo")}
              />,
              <ResourceCard
                title={t("resources.counseling.sanMateoPS")}
                href="https://www.housing.org/"
                content={t("resources.counseling.sanMateoPSinfo")}
              />,
            ],
          },
          {
            title: t("counties.fullname.santaClara"),
            cards: [
              <ResourceCard
                title={t("resources.counseling.santaClaraHC")}
                href="https://www.housingchoices.org/"
                content={t("resources.counseling.santaClaraHCinfo")}
              />,
              <ResourceCard
                title={t("resources.counseling.santaClaraPS")}
                href="https://www.housing.org/"
                content={t("resources.counseling.santaClaraPSinfo")}
              />,
            ],
          },
        ],
      },
      {
        sectionTitle: t("resources.vouchers.title"),
        sectionSubtitle: t("resources.vouchers.header"),
        cardsWithTitles: [
          {
            title: t("counties.fullname.alameda"),
            cards: [
              <ResourceCard
                title={t("resources.vouchers.alamedaHAcounty")}
                href="https://www.haca.net/"
                content=""
              />,
              <ResourceCard
                title={t("resources.vouchers.alamedaHAcity")}
                href="https://www.alamedahsg.org/"
                content=""
              />,
              <ResourceCard
                title={t("resources.vouchers.berkeleyHA")}
                href="https://berkeleyhousingauthority.org/"
                content=""
              />,
              <ResourceCard
                title={t("resources.vouchers.livermoreHA")}
                href="https://www.livermoreha.org/"
                content=""
              />,
              <ResourceCard
                title={t("resources.vouchers.oaklandHA")}
                href="https://www.oakha.org/"
                content=""
              />,
            ],
          },
          {
            title: t("counties.fullname.contraCosta"),
            cards: [
              <ResourceCard
                title={t("resources.vouchers.pittsburghHA")}
                href="https://pittsburgca.gov/"
                content=""
              />,
              <ResourceCard
                title={t("resources.vouchers.richmondHA")}
                href="https://www.richmondca.gov/"
                content=""
              />,
            ],
          },
          {
            title: t("counties.fullname.marin"),
            cards: [
              <ResourceCard
                title={t("resources.vouchers.marinHA")}
                href="https://marinhousing.org/"
                content=""
              />,
            ],
          },
          {
            title: t("counties.fullname.napa"),
            cards: [
              <ResourceCard
                title={t("resources.vouchers.napaHA")}
                href="https://cityofnapa.org/"
                content=""
              />,
            ],
          },
          {
            title: t("counties.fullname.sanFrancisco"),
            cards: [
              <ResourceCard
                title={t("resources.vouchers.sfHA")}
                href="https://sfha.org/"
                content=""
              />,
            ],
          },
          {
            title: t("counties.fullname.sanMateo"),
            cards: [
              <ResourceCard
                title={t("resources.vouchers.sanMateoHA")}
                href="https://www.smcgov.org/housing/"
                content=""
              />,
              <ResourceCard
                title={t("resources.vouchers.southSFHA")}
                href="https://ssfha.org/"
                content=""
              />,
            ],
          },
          {
            title: t("counties.fullname.santaClara"),
            cards: [
              <ResourceCard
                title={t("resources.vouchers.santaClara")}
                href="https://www.scchousingauthority.org/"
                content=""
              />,
            ],
          },
          {
            title: t("counties.fullname.solano"),
            cards: [
              <ResourceCard
                title={t("resources.vouchers.beniciaHA")}
                href="https://beniciahousingauthority.org/"
                content=""
              />,
              <ResourceCard
                title={t("resources.vouchers.fairfieldHA")}
                href="https://fairfield.ca.gov/"
                content=""
              />,
              <ResourceCard
                title={t("resources.vouchers.vacavilleHA")}
                href="https://cityofvacaville.com/"
                content=""
              />,
              <ResourceCard
                title={t("resources.vouchers.vallejoHA")}
                href="https://cityofvallejo.net/"
                content=""
              />,
            ],
          },
          {
            title: t("counties.fullname.sonoma"),
            cards: [
              <ResourceCard
                title={t("resources.vouchers.sonomaHA")}
                href="https://sonoma-county.org/"
                content=""
              />,
              <ResourceCard
                title={t("resources.vouchers.santaRosaHA")}
                href="https://srcity.org/"
                content=""
              />,
            ],
          },
        ],
      },
      {
        sectionTitle: t("resources.sharedHousingResources"),
        cardsWithTitles: [
          {
            title: t("counties.fullname.alameda"),
            cards: [
              <ResourceCard
                title={t("resources.sharedHousingResources.alameda.title")}
                href="https://frontporch.net/home-match/alameda/find-your-home/"
                content={t("resources.sharedHousingResources.alameda.content")}
              />,
            ],
          },
          {
            title: t("counties.fullname.contraCosta"),
            cards: [
              <ResourceCard
                title={t("resources.sharedHousingResources.contraCosta.title")}
                href="https://frontporch.net/home-match/contra-costa/find-your-home/"
                content={t("resources.sharedHousingResources.contraCosta.content")}
              />,
            ],
          },
          {
            title: t("counties.fullname.marin"),
            cards: [
              <ResourceCard
                title={t("resources.sharedHousingResources.marin.title")}
                href="https://frontporch.net/home-match/marin/find-your-home/"
                content={t("resources.sharedHousingResources.marin.content")}
              />,
            ],
          },
          {
            title: t("counties.fullname.sanFrancisco"),
            cards: [
              <ResourceCard
                title={t("resources.sharedHousingResources.sanFrancisco.title")}
                href="https://frontporch.net/home-match/san-francisco/find-your-home/"
                content={t("resources.sharedHousingResources.sanFrancisco.content")}
              />,
            ],
          },
          {
            title: t("counties.fullname.sanMateo"),
            cards: [
              <ResourceCard
                title={t("resources.sharedHousingResources.sanMateo.title")}
                href="https://hiphousing.org/programs/home-sharing-program/"
                content={t("resources.sharedHousingResources.sanMateo.content")}
              />,
            ],
          },
          {
            title: t("counties.fullname.santaClara"),
            cards: [
              <ResourceCard
                title={t("resources.sharedHousingResources.santaClara.title")}
                href="https://frontporch.net/home-match/santa-clara/find-your-home/"
                content={t("resources.sharedHousingResources.santaClara.content")}
              />,
            ],
          },
        ],
      },
      {
        sectionTitle: t("resources.211help"),
        sectionSubtitle: (
          <>
            <Markdown>{t("resources.211help.header")}</Markdown>
            <ul className="list-disc ml-5">
              <li>{t("resources.211help.header1")}</li>
              <li>{t("resources.211help.header2")}</li>
              <li>{t("resources.211help.header3")}</li>
            </ul>
          </>
        ),
        cards: [
          <ResourceCard
            title={t("resources.211help.title")}
            content={
              <ul className="list-disc ml-5">
                <li>{t("resources.211help.content1")}</li>
                <li>{t("resources.211help.content2")}</li>
                <li>{t("resources.211help.content3")}</li>
                <li>{t("resources.211help.content4")}</li>
                <li>{t("resources.211help.content5")}</li>
                <li>{t("resources.211help.content6")}</li>
                <li>{t("resources.211help.content7")}</li>
                <li>{t("resources.211help.content8")}</li>
              </ul>
            }
          />,
        ],
      },
      {
        sectionTitle: t("resources.nonHousingResources"),
        cards: [
          <ResourceCard
            title={t("resources.nonHousingResources.transportationBenefits.title")}
            content={
              <Markdown>
                {t("resources.nonHousingResources.transportationBenefits.content")}
              </Markdown>
            }
          />,
          <ResourceCard
            title={t("resources.nonHousingResources.taxFilingSupport.title")}
            content={
              <Markdown>{t("resources.nonHousingResources.taxFilingSupport.content")}</Markdown>
            }
          />,
          <ResourceCard
            title={t("resources.nonHousingResources.additionalResources.title")}
            content={
              <Markdown>{t("resources.nonHousingResources.additionalResources.content")}</Markdown>
            }
          />,
        ],
      },
    ],
  }
}
