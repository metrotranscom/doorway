/* eslint-disable @typescript-eslint/no-var-requires */
// Prints out a combination of an inputted csv file and existing translations file
// The CSV of the new translations must be in the format "key,value"
// Temporarily update the ui-components tsconfig to include `"module": "commonjs"`
// example: `ts-node generate-translations es new-spanish.csv > merged-spanish-translations.json`
const fs = require("fs")
const general = require("../../../sites/public/page_content/locale_overrides//general.json")
const es = require("../../../sites/public/page_content/locale_overrides//es.json")
const zh = require("../../../sites/public/page_content/locale_overrides//zh.json")
const vi = require("../../../sites/public/page_content/locale_overrides//vi.json")
const tl = require("../../../sites/public/page_content/locale_overrides//tl.json")
const ar = require("../../../sites/public/page_content/locale_overrides//ar.json")
const bn = require("../../../sites/public/page_content/locale_overrides//bn.json")
const ko = require("../../../sites/public/page_content/locale_overrides//ko.json")
const hy = require("../../../sites/public/page_content/locale_overrides//hy.json")
const fa = require("../../../sites/public/page_content/locale_overrides//fa.json")

function main() {
  if (process.argv.length < 4) {
    console.log(
      "usage: ts-node generate-translations es new-spanish.csv > merged-spanish-translations.json"
    )
    process.exit(1)
  }

  const languageMap = {
    general: general,
    es: es,
    zh: zh,
    vi: vi,
    tl: tl,
    ar: ar,
    bn: bn,
    ko: ko,
    hy: hy,
    fa: fa,
  }

  const [language, filePath] = process.argv.slice(2)

  // Process existing keys
  const mergedTranslations: string[] = []
  Object.keys(languageMap[language]).forEach((key) => {
    const formattedTranslation = `"${key}": "${languageMap[language][key]}",`
    mergedTranslations.push(JSON.stringify(formattedTranslation))
  })

  // Add new keys if not present
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const newTranslationsFile: any = fs.readFileSync(filePath, "utf-8")
  const newTranslations = newTranslationsFile.split("\n")
  newTranslations.forEach((translation: string) => {
    const [key, ...values] = translation.split(",")
    const value = values.join("_")
    if (!mergedTranslations[key]) {
      const formattedTranslation = `"${key}": "${value}",`
      mergedTranslations.push(JSON.stringify(formattedTranslation))
    }
  })

  mergedTranslations.sort()
  console.log("{")
  mergedTranslations.forEach((translation) => {
    console.log(JSON.parse(translation))
  })
  console.log("}")
}

void main()

export {}
