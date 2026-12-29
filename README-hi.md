# dsh-plugin-guide

**पहले सही प्रश्न पूछें: DeepSeek Harness प्लगइन्स के लिए ENTRY, FLOW और BOOST को स्पष्ट करें और वास्तविक जाँच को समर्पित टूल पर रूट करें।**

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · **हिन्दी** · [त्वरित शुरुआत](#त्वरित-शुरुआत) · [कॉन्फ़िगरेशन](#कॉन्फ़िगरेशन) · [अक्सर पूछे जाने वाले प्रश्न](#अक्सर-पूछे-जाने-वाले-प्रश्न)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-plugin-guide?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-guide) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-guide/verify.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-guide/actions/workflows/verify.yml) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-guide)

![dsh-plugin-guide real plugin detail screenshot in DeepSeek Harness Web UI](docs/assets/dsh-plugin-guide-plugins-card-2026-12-13.png)

*वास्तविक स्क्रीनशॉट (2026-12-13, DSH `0.3.0-rc.1`): Plugins → Installed विवरण पृष्ठ जो `1 total · 1 running` के साथ `DSH Plugin Guide` दिखाता है।*

## अवलोकन

`dsh-plugin-guide` DeepSeek Harness प्लगइन गुणवत्ता के लिए सामुदायिक मार्गदर्शन परत और ऑन-डिमांड एजेंट स्किल है। यह `ENTRY` (पहचान और बूट), `FLOW` (इंस्टॉल/कॉन्फ़िगर/उपयोग/अपग्रेड/अनइंस्टॉल यात्राएँ), और `BOOST` (Cordis सर्वोत्तम प्रथाएँ) को मैप करता है, होस्ट-संस्करण अंतर और साक्ष्य अनुशासन को प्रलेखित करता है, और निष्पादन योग्य अनुरूपता जाँच को [`dsh-standards`](https://github.com/PerryLink/dsh-standards) पर रूट करता है।

## त्वरित शुरुआत

1. अपने DeepSeek Harness प्रोफ़ाइल में `dsh-plugin-guide` इंस्टॉल करें:

```sh
dsh plugin --profile web add dsh-plugin-guide
```

2. माउंट की गई पंक्ति सत्यापित करें:

```sh
dsh --profile web --dump-config | grep -A2 'id: dsh-plugin-guide'
# Windows PowerShell
dsh --profile web --dump-config | Select-String 'id: dsh-plugin-guide'
```

3. किसी प्लगइन की समीक्षा करने के लिए सत्र में ऑन-डिमांड स्किल को कॉल करें:

```text
Review ./my-plugin with dsh-plugin-guide: give the ENTRY status first and list which layers remain not-run.
```

## मुख्य क्षमताएँ

- **तीन-ट्रैक गुणवत्ता मानचित्र**: `ENTRY`, `FLOW`, और `BOOST` को अलग रखता है और साक्ष्य अनुशासन लागू करता है (`static` ≠ `runtime`, `recognized` ≠ `pass`, `not-run` ≠ `pass`)।
- **स्पष्ट पैकेज सीमाएँ**: मार्गदर्शन और रूटिंग यहाँ हैं; निष्पादन योग्य जाँच [`dsh-standards`](https://github.com/PerryLink/dsh-standards) में, विनिर्देश खंड `dsh-plugin-spec` में, और स्कैफ़ोल्डिंग/CLI टूलिंग [`dsh-primer`](https://github.com/PerryLink/dsh-primer) में हैं।
- **ऑन-डिमांड बंडल स्किल**: निर्देशिका `resourceBase` के साथ `SKILL.md` पंजीकृत करता है ताकि यह सिस्टम प्रॉम्प्ट को बढ़ाए बिना केवल अनुरोध किए जाने पर ही लोड हो।
- **शून्य बिल्ड चरण**: सीधे `index.js`, `SKILL.md`, और `docs/` वितरित करता है और अनइंस्टॉल पर साफ़-सुथरे ढंग से अपंजीकृत हो जाता है।

## यह कैसे काम करता है

![dsh-plugin-guide assembly and routing diagram](docs/assets/dsh-plugin-guide-flow-v4-light.svg)

`cordis.patch.yml` `index.js` को माउंट करता है, जो `SKILL.md` से YAML फ्रंटमैटर हटाता है और एक निर्देशिका `resourceBase` के साथ `ctx.skills` पर `dsh-plugin-guide` पंजीकृत करता है जो `./docs/...` लिंक हल करता है और सत्यापन कमांड को `dsh-standards` पर रूट करता है।

## कमांड, टूल और UI

| प्रविष्टि | प्रकार | विवरण |
| :--- | :--- | :--- |
| `dsh-plugin-guide` | एजेंट स्किल | ऑन-डिमांड गुणवत्ता मानचित्र, होस्ट-संस्करण अंतर और जाँच राउटर |
| `docs/levels.md` | गाइड दस्तावेज़ | एक-पृष्ठ ENTRY / FLOW / BOOST अवलोकन |
| `docs/release-checklist.md` | गाइड दस्तावेज़ | प्री-रिलीज़ प्लगइन स्व-जाँच सूची |

## कॉन्फ़िगरेशन

[docs/configuration.md](docs/configuration.md) देखें। यह पैकेज कोई Schemastery `Config` घोषित नहीं करता और कोई `config.*` कुंजी नहीं पढ़ता; केवल `cordis.patch.yml` पंक्ति (`id` / `name`) लागू होती है।

## सुरक्षा सीमाएँ, अनुमतियाँ और ज्ञात सीमाएँ

- **घोषित क्षमता**: केवल `fs:read` (बंडल किए गए `SKILL.md` और `docs/` पढ़ता है); शून्य नेटवर्क कॉल, शून्य उप-प्रक्रिया निष्पादन।
- **सामुदायिक मार्गदर्शिका, प्रमाणन नहीं**: कोई प्रमाणन, स्कोर या रैंकिंग जारी नहीं करता; लाइव होस्ट API हस्ताक्षरों के लिए आधिकारिक `dsh-doc` देखें।

## संगतता

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Zero runtime dependencies · Last verified on `dsh-v0.4.0-rc.1` (2026-12-27)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm कुल डाउनलोड: **46,504** (2026-08-16 से 2026-12-21, [आधिकारिक API](https://api.npmjs.org/downloads/point/2026-08-16:2026-12-21/dsh-plugin-guide); npm आधिकारिक गणना, CI/मिरर/बॉट सहित)
<!-- /automd:npm-downloads -->

## एक्सटेंशन और उन्नत उपयोग

- निष्पादन योग्य ENTRY और तीन-ट्रैक ऑडिट के लिए `dsh-standards` के साथ जोड़ें:

```sh
npx dsh-standards ./my-plugin --scope entry --entry-claim static
npx -p dsh-standards dsh-levels ./my-plugin --format json
```

## अक्सर पूछे जाने वाले प्रश्न

- **स्कैफ़ोल्डर और `dsh-plugin-dev` CLI कहाँ चले गए?** `0.4.0` के बाद से, वे [`dsh-primer`](https://github.com/PerryLink/dsh-primer) में हैं; यह पैकेज मार्गदर्शन पर केंद्रित है।
- **क्या यह हर बातचीत में टोकन जोड़ता है?** नहीं; स्किल केवल कॉल किए जाने पर लोड होता है।
- **`not-run` को `pass` के रूप में क्यों नहीं रिपोर्ट किया जा सकता?** साक्ष्य नियमों के अनुसार प्रत्येक `pass` के लिए कमांड, आर्टिफैक्ट, वातावरण और तिथि आवश्यक है।

## इकोसिस्टम और अंतरसंचालनीयता

`dsh-plugin-guide` `dsh-standards`, `dsh-primer`, और `dsh-clinic` के साथ PerryLink DSH प्लगइन परिवार का हिस्सा है। पूर्ण 99-प्लगइन कैटलॉग के लिए [docs/family.md](docs/family.md) देखें।

## विकास और लाइसेंस

```sh
npm test
npm run check
```

लाइसेंस: [Apache-2.0](LICENSE)।

<!-- automd:footer -->
© PerryLink · [GitHub](https://github.com/PerryLink/dsh-plugin-guide) · [Gitee](https://gitee.com/perrylink/dsh-plugin-guide) · [npm](https://www.npmjs.com/package/dsh-plugin-guide)
<!-- /automd:footer -->
