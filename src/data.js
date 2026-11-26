// The IVF Dictionary — term data
// Markup in `prose`: [[slug|display text]] creates an inline link to another term.

export const site = {
  title: 'The IVF Dictionary',
  credit: 'IVF, explained plainly',
  intro: 'Everybody throws around blastocysts, trigger shots, PGT and live birth rates — and half the time nobody agrees on what they mean.',
  intro2: "So here's a dictionary. Every term in plain English, wired into a graph so you can see how the ideas connect instead of memorising a list. Click a node and follow the threads.",
  sourceName: 'ivf-explained',
  sourceUrl: 'https://www.hfea.gov.uk/about-ivf/',
  note: 'Educational only. This is not medical advice — your clinic is the source of truth for your own treatment.'
};

export const sections = [
  { id: 'basics', name: 'The Basics', color: '#1a1a19', source: 'https://www.nhs.uk/conditions/ivf/' },
  { id: 'stimulation', name: 'Stimulation & Retrieval', color: '#8a5a3b', source: 'https://www.hfea.gov.uk/treatments/fertility-treatment/ivf-treatment/' },
  { id: 'lab', name: 'The Lab', color: '#3f6f6a', source: 'https://www.hfea.gov.uk/about-ivf/what-happens-during-ivf/' },
  { id: 'genetics', name: 'Genetics & Testing', color: '#6b5b95', source: 'https://www.asrm.org/topics/detail/preimplantation-genetic-testing/' },
  { id: 'transfer', name: 'The Transfer', color: '#a05a2c', source: 'https://www.nhs.uk/conditions/ivf/what-happens/' },
  { id: 'outcomes', name: 'Outcomes & Numbers', color: '#4c6f9c', source: 'https://www.hfea.gov.uk/about-ivf/ivf-success-rates/' },
  { id: 'choices', name: 'Risks, Choices & Care', color: '#8a4b6b', source: 'https://www.hfea.gov.uk/treatments/fertility-treatment/' }
];

export const terms = [
  // ── The Basics ────────────────────────────────────────────────
  {
    id: 'ivf', term: 'IVF', section: 'basics',
    def: 'In vitro fertilization. Eggs and sperm are combined outside the body, embryos grow in a lab, and one is placed into the uterus.',
    prose: 'IVF is a way of making a [[zygote|zygote]] outside the body. Instead of sperm meeting egg inside the fallopian tube, an [[embryologist|embryologist]] brings them together in a dish. The resulting [[embryo|embryo]] is cultured for a few days, then a [[embryo-transfer|transfer]] puts it back into the [[endometrium|womb]]. The whole point is to bypass a blocked tube, low sperm quality, or unexplained infertility — and to be able to watch the earliest steps closely.',
    usage: ['So IVF means the fertilisation happens in a dish rather than inside me?', 'Yes. We collect your [[oocyte|eggs]], combine them with sperm in the lab, and return one [[blastocyst|blastocyst]] to your uterus a few days later.'],
    related: ['icsi','oocyte','embryo','embryo-transfer','fertilization','live-birth-rate'],
    source: 'https://www.nhs.uk/conditions/ivf/'
  },
  {
    id: 'icsi', term: 'ICSI', section: 'basics',
    def: 'Intracytoplasmic sperm injection. A single sperm is injected directly into an egg, bypassing the need for sperm to fertilise it on their own.',
    prose: 'ICSI is the version of [[ivf|IVF]] where the embryologist picks one sperm and injects it into the [[oocyte|egg]] with a microscopic needle. It was developed for severe male-factor infertility, but clinics now use it for many cases — previous failed [[fertilization|fertilization]], poor sperm, or eggs collected after [[egg-retrieval|retrieval]] that need help. It changes how fertilisation happens, not the genes passed on.',
    usage: ['Does ICSI mean you choose the sperm?', 'We select one motile sperm under the microscope and inject it. The genetic contribution is still from you and your partner; we are just removing the step where sperm has to find the egg itself.'],
    related: ['ivf','oocyte','sperm','fertilization','embryologist','insemination'],
    source: 'https://www.hfea.gov.uk/treatments/fertility-treatment/ivf-treatment/'
  },
  {
    id: 'oocyte', term: 'Oocyte', section: 'basics',
    def: 'An egg cell. In IVF this is the cell retrieved from the ovary that can be fertilised by sperm.',
    prose: 'An oocyte is the female [[gamete|gamete]] — the cell that carries half the chromosomes needed for a baby. Before ovulation it matures inside a [[follicle|follicle]] in the ovary. During [[ovarian-stimulation|stimulation]] we encourage several follicles to grow, then [[egg-retrieval|collect the eggs]] as part of a [[cumulus-complex|cumulus–oocyte complex]]. Only a mature oocyte can be fertilised.',
    usage: ['How many oocytes did we get?', 'Twelve were collected; nine were mature enough to inseminate. The rest were not at the right stage, which is normal.'],
    related: ['egg-retrieval','follicle','gamete','cumulus-complex','fertilization','egg-freezing'],
    source: 'https://www.nhs.uk/conditions/ivf/what-happens/'
  },
  {
    id: 'sperm', term: 'Sperm', section: 'basics',
    def: 'The male gamete. Each sperm carries half the genetic instructions needed to make an embryo.',
    prose: 'Sperm are the male [[gamete|gametes]], produced in the testes. In conventional [[insemination|IVF]] hundreds of thousands are placed near the egg and one gets through the [[zona-pellucida|outer shell]]. In [[icsi|ICSI]] a single sperm is chosen and injected. Sperm quality — count, movement and shape — is one of the main reasons a clinic might recommend ICSI.',
    usage: ['If his sperm count is low, does IVF still work?', 'Often yes. With [[icsi|ICSI]] we only need one good sperm per egg, so we can bypass many count and motility problems.'],
    related: ['gamete','icsi','insemination','donor-sperm','fertilization'],
    source: 'https://www.nhs.uk/conditions/male-infertility/'
  },
  {
    id: 'fertilization', term: 'Fertilization', section: 'basics',
    def: 'The moment a sperm and egg fuse and their chromosomes combine to form the first cell of an embryo.',
    prose: 'Fertilization turns an [[oocyte|egg]] and a [[sperm|sperm]] into a [[zygote|zygote]]. In natural conception it happens in the fallopian tube; in IVF it happens in the lab, either by [[insemination|simply mixing them]] or by [[icsi|ICSI]]. The embryologist checks the next day for the right number of pronuclei — the early signs that fertilisation happened normally.',
    usage: ['Did any of the eggs fertilise?', 'Eight of nine. One did not show the expected pronuclei this morning, so it will not be used.'],
    related: ['zygote','icsi','insemination','embryologist','oocyte'],
    source: 'https://www.hfea.gov.uk/about-ivf/what-happens-during-ivf/'
  },
  {
    id: 'zygote', term: 'Zygote', section: 'basics',
    def: 'The first single cell of a new embryo, formed as soon as the egg and sperm have fused.',
    prose: 'The zygote is the one-cell [[embryo|embryo]] created by [[fertilization|fertilization]]. It carries two sets of chromosomes — one from the egg, one from the sperm. Over the next day it begins [[cleavage|cleaving]] into two, four, then eight cells. It is a brief stage in IVF, observed on day one before the embryo moves on.',
    usage: ['Is the zygote already a baby?', 'No — it is a single cell with a full set of instructions. A great deal has to go right over the following days before it can [[implantation|implant]].'],
    related: ['fertilization','embryo','cleavage','blastocyst','embryologist'],
    source: 'https://en.wikipedia.org/wiki/Zygote'
  },
  {
    id: 'cleavage', term: 'Cleavage', section: 'basics',
    def: 'The early divisions of an embryo, where one cell splits into two, four, eight, without the embryo growing larger.',
    prose: 'Cleavage is the series of rapid cell divisions after the [[zygote|zygote]] stage. By day two an [[embryo|embryo]] may have 2–4 cells; by day three, 6–8. The embryo is still inside its [[zona-pellucida|shell]], so it is being divided into smaller cells rather than growing. Regular, even cleavage is one of the things embryologists look at when grading day-three embryos.',
    usage: ['How are the embryos doing on day three?', 'They are at the six-to-eight-cell stage with even, tidy cleavage — that is a reassuring pattern.'],
    related: ['zygote','embryo','morphology','blastocyst','embryologist'],
    source: 'https://en.wikipedia.org/wiki/Cleavage_(embryo)'
  },
  {
    id: 'embryo', term: 'Embryo', section: 'basics',
    def: 'The developing early human, from the first cell division until implantation and the early weeks of pregnancy.',
    prose: 'In IVF, an embryo is what you get after [[fertilization|fertilization]]: first a [[zygote|zygote]], then a small ball of cells dividing by [[cleavage|cleavage]], and by day five a [[blastocyst|blastocyst]]. It is judged by [[morphology|appearance]] and, if you choose, tested with [[pgt|PGT]]. One embryo is usually transferred; the rest can be frozen by [[vitrification|vitrification]] for later.',
    usage: ['How many embryos do you normally transfer?', 'We recommend one, to avoid [[multiple-pregnancy|twins]]. Any good spare embryos can be frozen for a future [[frozen-embryo-transfer|frozen transfer]].'],
    related: ['zygote','blastocyst','embryo-transfer','vitrification','pgt','embryo-donation'],
    source: 'https://www.nhs.uk/conditions/ivf/what-happens/'
  },
  {
    id: 'blastocyst', term: 'Blastocyst', section: 'basics',
    def: 'A day-five or day-six embryo with a fluid-filled cavity, an inner cell mass and an outer layer that will become the placenta.',
    prose: 'A blastocyst is a more developed [[embryo|embryo]]. The cells have separated into two groups: the [[inner-cell-mass|inner cell mass]] that will become the baby, and the [[trophectoderm|trophectoderm]] that will become the placenta. It has a fluid cavity and is ready to hatch from the [[zona-pellucida|shell]] and implant. Growing embryos to blastocyst helps clinics choose which one to transfer, but not every embryo makes it that far.',
    usage: ['Why wait until day five?', 'Reaching the [[blastocyst|blastocyst]] stage is a useful filter — embryos that develop well to this point tend to have a better chance of [[implantation|implanting]].'],
    related: ['embryo','inner-cell-mass','trophectoderm','blastocyst-grading','embryo-transfer','zona-pellucida'],
    source: 'https://www.hfea.gov.uk/about-ivf/what-happens-during-ivf/'
  },
  {
    id: 'inner-cell-mass', term: 'Inner cell mass', section: 'basics',
    def: 'The cluster of cells inside a blastocyst that goes on to form the fetus.',
    prose: 'The inner cell mass (ICM) is the group of cells tucked inside the [[blastocyst|blastocyst]] that will become the baby. The other cells, the [[trophectoderm|trophectoderm]], mostly build the placenta. In [[blastocyst-grading|blastocyst grading]] the ICM is looked at closely — a tight, distinct cluster is generally a better sign than scattered cells.',
    usage: ['What does "5AA" mean on my report?', 'It is a [[blastocyst-grading|grade]]: 5 is the expansion stage, and the two As describe a good inner cell mass and good trophectoderm.'],
    related: ['blastocyst','trophectoderm','blastocyst-grading','embryo','pgt'],
    source: 'https://en.wikipedia.org/wiki/Inner_cell_mass'
  },
  {
    id: 'trophectoderm', term: 'Trophectoderm', section: 'basics',
    def: 'The outer layer of cells of a blastocyst, which mainly develops into the placenta and supporting tissues.',
    prose: 'Trophectoderm (TE) is the outside shell of cells of a [[blastocyst|blastocyst]]. These cells help the embryo attach to the [[endometrium|uterine lining]] and go on to form most of the placenta, while the [[inner-cell-mass|inner cell mass]] forms the baby. Because TE cells are not the fetus, they are the cells typically taken during an embryo [[biopsy|biopsy]] for [[pgt|PGT]].',
    usage: ['Does testing the outer cells tell us about the baby?', 'It gives a very good indication, but it is a sample, not a perfect read — [[mosaicism|mosaicism]] is one reason results can be uncertain.'],
    related: ['blastocyst','inner-cell-mass','biopsy','pgt','implantation'],
    source: 'https://en.wikipedia.org/wiki/Trophoblast'
  },
  {
    id: 'implantation', term: 'Implantation', section: 'basics',
    def: 'The process where a blastocyst attaches to and burrows into the uterine lining.',
    prose: 'Implantation happens about six to ten days after fertilisation, when a hatched [[blastocyst|blastocyst]] attaches to the receptive [[endometrium|lining]] and begins to embed. It needs a dialogue between embryo and womb, plus enough [[progesterone|progesterone]] to keep the lining supportive. A pregnancy test detects the hormones that rise after implantation — which is why testing too early can give a negative result.',
    usage: ['Why can\'t I test the day after transfer?', 'The embryo needs time to [[implantation|implant]] and start producing hCG. Testing early can show a false negative — or pick up a [[chemical-pregnancy|chemical pregnancy]].'],
    related: ['endometrium','blastocyst','progesterone','window-of-implantation','pregnancy-test'],
    source: 'https://www.nhs.uk/conditions/ivf/what-happens/'
  },
  {
    id: 'endometrium', term: 'Endometrium', section: 'basics',
    def: 'The lining of the uterus. It thickens each cycle and, when receptive, allows an embryo to implant.',
    prose: 'The endometrium is the inner lining of the womb. Under the influence of oestrogen it grows thicker in the first half of the cycle; after ovulation, [[progesterone|progesterone]] changes it into a secretory lining ready for [[implantation|implantation]]. In IVF, [[endometrial-preparation|endometrial preparation]] controls this process so the timing of a [[frozen-embryo-transfer|frozen transfer]] lines up with the embryo.',
    usage: ['What does "lining 8mm and trilaminar" mean?', 'It describes a thick, three-layer pattern on ultrasound that is often considered favourable for a [[embryo-transfer|transfer]].'],
    related: ['implantation','endometrial-preparation','progesterone','window-of-implantation','embryo-transfer'],
    source: 'https://www.nhs.uk/conditions/endometriosis/'
  },
  {
    id: 'gamete', term: 'Gamete', section: 'basics',
    def: 'A reproductive cell — an egg or a sperm — carrying one set of chromosomes.',
    prose: 'Gametes are the cells used for reproduction: the [[oocyte|oocyte]] and the [[sperm|sperm]]. Each carries one copy of each chromosome, so when they fuse at [[fertilization|fertilization]] the resulting [[zygote|zygote]] has two copies. IVF is, at its core, the handling of gametes outside the body.',
    usage: ['Is a gamete the same as an embryo?', 'No. A gamete is an egg or sperm on its own. An [[embryo|embryo]] only exists after they fuse.'],
    related: ['oocyte','sperm','fertilization','zygote','egg-freezing'],
    source: 'https://en.wikipedia.org/wiki/Gamete'
  },

  // ── Stimulation & Retrieval ───────────────────────────────────
  {
    id: 'ovarian-stimulation', term: 'Ovarian stimulation', section: 'stimulation',
    def: 'Hormone injections that encourage several ovarian follicles to mature at once, rather than the usual single egg.',
    prose: 'Ovarian stimulation is the first active phase of an IVF cycle. Daily [[fsh|FSH]] injections, sometimes with [[gnrh-antagonist|GnRH drugs]], push several [[follicle|follicles]] to grow together. Blood tests and ultrasounds track oestradiol and follicle size. A [[trigger-shot|trigger shot]] finishes maturation, and [[egg-retrieval|retrieval]] follows about 36 hours later. More eggs means more chances — but also a higher risk of [[ohss|OHSS]].',
    usage: ['Why are you making me produce so many eggs?', 'One egg per cycle is the natural pattern. Stimulation gives us several [[oocyte|oocytes]] so that, after lab work, we have a better chance of a usable [[blastocyst|blastocyst]].'],
    related: ['fsh','follicle','trigger-shot','egg-retrieval','ohss','freeze-all'],
    source: 'https://www.hfea.gov.uk/treatments/fertility-treatment/ivf-treatment/'
  },
  {
    id: 'follicle', term: 'Follicle', section: 'stimulation',
    def: 'A fluid-filled sac in the ovary that holds a developing egg.',
    prose: 'A follicle is the small sac in the ovary where an [[oocyte|egg]] matures. Stimulation grows many of them, and ultrasound counts and measures them — a follicle around 17–20 mm is often considered mature. On [[egg-retrieval|egg retrieval day]] a needle is guided into each follicle to aspirate the egg inside, still wrapped in its [[cumulus-complex|cumulus cells]].',
    usage: ['How many follicles do you see?', 'Twelve on the right, eight on the left — a good response. We will trigger when the leading ones reach the right size.'],
    related: ['ovarian-stimulation','oocyte','egg-retrieval','cumulus-complex','trigger-shot'],
    source: 'https://www.nhs.uk/conditions/ivf/what-happens/'
  },
  {
    id: 'fsh', term: 'FSH', section: 'stimulation',
    def: 'Follicle-stimulating hormone. The main injection drug that drives follicle growth during stimulation.',
    prose: 'FSH (follicle-stimulating hormone) is normally released by the pituitary to grow a [[follicle|follicle]] each month. In IVF it is given as a daily injection, often for 8–12 days, at a dose tailored to your age, reserve and response. Too little and few follicles develop; too much raises the risk of [[ohss|OHSS]]. The dose is adjusted from blood oestradiol and ultrasound findings.',
    usage: ['Do I have to inject this myself?', 'Yes, usually into the abdomen — the nurse will teach you. The aim is steady stimulation of several [[follicle|follicles]].'],
    related: ['ovarian-stimulation','follicle','gnrh-antagonist','gnrh-agonist','ohss'],
    source: 'https://en.wikipedia.org/wiki/Follicle-stimulating_hormone'
  },
  {
    id: 'lh', term: 'LH', section: 'stimulation',
    def: 'Luteinizing hormone. The natural signal that triggers ovulation; monitored closely during stimulation.',
    prose: 'LH (luteinizing hormone) is the pituitary hormone that normally causes ovulation and supports the corpus luteum. During [[ovarian-stimulation|stimulation]], clinics watch LH levels because an early surge can mean eggs are released before [[egg-retrieval|retrieval]]. [[GnRH-antagonist|Antagonists]] are often used to prevent that premature surge.',
    usage: ['Why are you checking my LH every day?', 'To catch a surge early. If LH rises too soon, we may trigger or adjust your protocol to protect the [[oocyte|eggs]].'],
    related: ['gnrh-antagonist','trigger-shot','ovarian-stimulation','progesterone','follicle'],
    source: 'https://en.wikipedia.org/wiki/Luteinizing_hormone'
  },
  {
    id: 'gnrh-agonist', term: 'GnRH agonist', section: 'stimulation',
    def: 'A drug that first stimulates, then suppresses, the pituitary — used in the longer IVF protocol.',
    prose: 'A GnRH agonist is a synthetic version of the hormone that controls pituitary release of [[fsh|FSH]] and [[lh|LH]]. Given continuously, it initially stimulates then switches the pituitary down. Starting it in the previous cycle prevents an early LH surge and gives the clinic tight control of timing. It is the "long protocol"; the [[gnrh-antagonist|antagonist]] protocol is the quicker alternative.',
    usage: ['Why did I start the nasal spray last month?', 'That is the [[gnrh-agonist|agonist]] downregulation phase — it quietens your own hormones so stimulation can be controlled precisely.'],
    related: ['gnrh-antagonist','fsh','lh','ovarian-stimulation','trigger-shot'],
    source: 'https://en.wikipedia.org/wiki/Gonadotropin-releasing_hormone_agonist'
  },
  {
    id: 'gnrh-antagonist', term: 'GnRH antagonist', section: 'stimulation',
    def: 'A drug that rapidly blocks the pituitary\'s LH surge, used later in a shorter stimulation cycle.',
    prose: 'A GnRH antagonist blocks the pituitary almost immediately, preventing a premature [[lh|LH]] surge. It is added a few days into [[ovarian-stimulation|stimulation]] and is common in shorter protocols, and in patients at risk of [[ohss|OHSS]]. Because suppression is fast and reversible, the protocol is shorter and the [[trigger-shot|trigger]] can be timed tightly.',
    usage: ['What does the antagonist do?', 'It holds off your natural LH surge so the [[oocyte|eggs]] stay where we can collect them, until we decide to trigger.'],
    related: ['gnrh-agonist','lh','ovarian-stimulation','ohss','trigger-shot'],
    source: 'https://en.wikipedia.org/wiki/Gonadotropin-releasing_hormone_antagonist'
  },
  {
    id: 'trigger-shot', term: 'Trigger shot', section: 'stimulation',
    def: 'An injection of hCG or a GnRH agonist that makes the final eggs mature before retrieval.',
    prose: 'The trigger shot is the injection that completes [[oocyte|oocyte]] maturation. It is usually hCG, which acts like a powerful [[lh|LH]] surge, or a [[gnrh-agonist|GnRH agonist]] in some protocols. [[Egg-retrieval|Retrieval]] is timed about 36 hours later — before the eggs would be released naturally. A missed or mis-timed trigger can mean fewer mature eggs.',
    usage: ['When is my trigger?', 'Tonight at 8pm. Come in 36 hours later for your [[egg-retrieval|egg collection]] — the timing matters.'],
    related: ['ovarian-stimulation','lh','gnrh-agonist','egg-retrieval','oocyte'],
    source: 'https://www.hfea.gov.uk/treatments/fertility-treatment/ivf-treatment/'
  },
  {
    id: 'egg-retrieval', term: 'Egg retrieval', section: 'stimulation',
    def: 'A short procedure under sedation where eggs are collected from the ovaries with a needle guided by ultrasound.',
    prose: 'Egg retrieval (egg collection) happens about 36 hours after the [[trigger-shot|trigger]]. Under sedation, a thin needle passes through the vaginal wall, guided by ultrasound, and aspirates the fluid from each [[follicle|follicle]]. The [[cumulus-complex|egg–cumulus complexes]] are handed to the lab straight away. It takes around 20–30 minutes; most people go home the same day.',
    usage: ['Will it hurt afterwards?', 'Some cramping and bloating is common. We will monitor you for [[ohss|OHSS]] and you can take simple painkillers.'],
    related: ['opu','follicle','trigger-shot','cumulus-complex','ohss'],
    source: 'https://www.nhs.uk/conditions/ivf/what-happens/'
  },
  {
    id: 'opu', term: 'OPU', section: 'stimulation',
    def: 'Oocyte pick-up — the clinical shorthand for egg retrieval.',
    prose: 'OPU stands for oocyte pick-up: the same procedure as [[egg-retrieval|egg retrieval]]. You may see it on a consent form or schedule. "Oocyte" is the clinical word for [[oocyte|egg]], and "pick-up" refers to collecting the egg–cumulus complexes from the [[follicle|follicles]].',
    usage: ['Is OPU the same as egg collection?', 'Yes — same procedure, different wording on the paperwork.'],
    related: ['egg-retrieval','oocyte','follicle','cumulus-complex','ovarian-stimulation'],
    source: 'https://www.hfea.gov.uk/glossary/'
  },
  {
    id: 'cumulus-complex', term: 'Cumulus complex', section: 'stimulation',
    def: 'An egg still surrounded by the cloud of support cells it was retrieved with.',
    prose: 'The cumulus–oocyte complex is the [[oocyte|egg]] plus the cumulus cells around it, collected together at [[egg-retrieval|retrieval]]. Those cells nourish the egg and are stripped away in the lab to assess maturity. In conventional [[insemination|IVF]] they are left in place with the sperm; for [[icsi|ICSI]] the embryologist removes them before injecting a single sperm.',
    usage: ['What do you do with the egg straight after collection?', 'We identify each [[cumulus-complex|cumulus complex]] under the microscope, then decide whether to inseminate or proceed with [[icsi|ICSI]].'],
    related: ['egg-retrieval','oocyte','insemination','icsi','embryologist'],
    source: 'https://en.wikipedia.org/wiki/Cumulus_oocyte_complex'
  },
  {
    id: 'freeze-all', term: 'Freeze-all', section: 'stimulation',
    def: 'Freezing every embryo from a cycle instead of doing a fresh transfer.',
    prose: 'With a freeze-all cycle, all usable [[embryo|embryos]] are frozen by [[vitrification|vitrification]] and transferred in a later, more controlled cycle. Clinics recommend it when there is a high risk of [[ohss|OHSS]], when the lining is not ideal, after a very high response, or sometimes for genetic testing turnaround. The later transfer is a [[frozen-embryo-transfer|frozen transfer]].',
    usage: ['Why freeze everything if I am here now?', 'Your response is high and your lining is not ideal. Freezing lets us prepare the [[endometrium|lining]] calmly in a later cycle and lowers the OHSS risk.'],
    related: ['vitrification','ohss','frozen-embryo-transfer','ovarian-stimulation','embryo'],
    source: 'https://www.hfea.gov.uk/treatments/fertility-treatment/ivf-treatment/'
  },

  // ── The Lab ───────────────────────────────────────────────────
  {
    id: 'embryologist', term: 'Embryologist', section: 'lab',
    def: 'The lab specialist who handles eggs, sperm and embryos throughout an IVF cycle.',
    prose: 'An embryologist is the scientist in the IVF lab. They identify eggs after [[egg-retrieval|retrieval]], perform [[insemination|insemination]] or [[icsi|ICSI]], check [[fertilization|fertilization]], culture and grade [[embryo|embryos]], do [[biopsy|biopsies]] for [[pgt|PGT]], freeze with [[vitrification|vitrification]], and perform the [[embryo-transfer|transfer]] in many clinics. It is a hands-on, highly regulated job.',
    usage: ['Who will actually be doing the injection?', 'Your [[embryologist|embryologist]] — the same team will update you at each stage of lab development.'],
    related: ['ivf','icsi','insemination','blastocyst-grading','biopsy','embryo-transfer'],
    source: 'https://www.hfea.gov.uk/about-ivf/what-happens-during-ivf/'
  },
  {
    id: 'insemination', term: 'Insemination', section: 'lab',
    def: 'Conventional IVF: sperm and egg are placed together in a dish so fertilisation can happen on its own.',
    prose: 'In conventional insemination, prepared [[sperm|sperm]] are placed in a dish with the [[oocyte|egg]] (or [[cumulus-complex|cumulus complex]]) and left to achieve [[fertilization|fertilization]] naturally. It is the original IVF method and is preferred when sperm quality is reasonable. If sperm are very low in number or motility, the lab will recommend [[icsi|ICSI]] instead.',
    usage: ['Are you doing ICSI or standard IVF?', 'Standard [[insemination|insemination]] this time — the sample parameters are good enough that we do not need to inject.'],
    related: ['ivf','icsi','fertilization','sperm','embryologist'],
    source: 'https://www.hfea.gov.uk/about-ivf/what-happens-during-ivf/'
  },
  {
    id: 'embryo-culture', term: 'Embryo culture', section: 'lab',
    def: 'Growing embryos in a carefully controlled incubator for two to six days after fertilisation.',
    prose: 'Embryo culture is the time the [[embryo|embryos]] spend in the lab after [[fertilization|fertilization]]. The culture medium supplies nutrients, and the [[incubator|incubator]] holds temperature, pH and gas levels steady. Embryos are usually grown to day 3 or, more often now, to the [[blastocyst|blastocyst]] stage on day 5 or 6. [[Time-lapse|Time-lapse imaging]] may watch them without disturbance.',
    usage: ['When will you know how many made it?', 'We will call on day three, and again on day five if we are culturing to [[blastocyst|blastocyst]].'],
    related: ['embryo','incubator','blastocyst','morphology','time-lapse'],
    source: 'https://www.hfea.gov.uk/about-ivf/what-happens-during-ivf/'
  },
  {
    id: 'incubator', term: 'Incubator', section: 'lab',
    def: 'A controlled chamber that keeps embryos at the right temperature, humidity and gas levels while they grow.',
    prose: 'The IVF incubator holds conditions close to the fallopian tube: around 37°C, controlled humidity, and often lower oxygen than room air. Some modern incubators have cameras built in for [[time-lapse|time-lapse monitoring]]. Stability matters — [[embryo|embryos]] are sensitive to changes in temperature and pH during [[embryo-culture|culture]].',
    usage: ['Why can\'t you just look at them whenever you want?', 'Each check means moving them and changing conditions briefly — that is why many labs use [[time-lapse|time-lapse]] instead.'],
    related: ['embryo-culture','time-lapse','embryo','embryologist'],
    source: 'https://en.wikipedia.org/wiki/Incubator_(laboratory)'
  },
  {
    id: 'time-lapse', term: 'Time-lapse imaging', section: 'lab',
    def: 'A camera system that photographs developing embryos at intervals, so development can be reviewed without disturbing them.',
    prose: 'Time-lapse imaging takes pictures of each [[embryo|embryo]] every few minutes inside a special [[incubator|incubator]]. The sequence lets embryologists see the exact timing of cell divisions — useful alongside [[morphology|appearance]] when choosing which [[blastocyst|blastocyst]] to transfer. It does not guarantee a higher pregnancy rate for everyone, but it gives more information without handling the embryos.',
    usage: ['What extra information does time-lapse give you?', 'It shows the timing and pattern of divisions, so we can spot embryos that develop smoothly and avoid taking them out of the incubator.'],
    related: ['incubator','morphology','blastocyst-grading','embryo-culture','embryologist'],
    source: 'https://en.wikipedia.org/wiki/Time-lapse_microscopy'
  },
  {
    id: 'blastocyst-grading', term: 'Blastocyst grading', section: 'lab',
    def: 'A three-part score describing a blastocyst\'s expansion, inner cell mass and trophectoderm quality.',
    prose: 'Blastocysts are graded with a number and two letters, for example 5AA. The number (1–6) describes how expanded the [[blastocyst|blastocyst]] is; the first letter grades the [[inner-cell-mass|inner cell mass]]; the second grades the [[trophectoderm|trophectoderm]]. A higher grade is generally favourable, but a grade is a snapshot, not a verdict — it cannot tell you whether the embryo is genetically normal (that is [[pgt-a|PGT-A]]).',
    usage: ['Is a 4AA better than a 5BB?', 'Both are good. The grade helps rank embryos for transfer, but it is only one factor and does not tell the whole story.'],
    related: ['blastocyst','inner-cell-mass','trophectoderm','morphology','pgt-a'],
    source: 'https://www.hfea.gov.uk/about-ivf/what-happens-during-ivf/'
  },
  {
    id: 'morphology', term: 'Morphology', section: 'lab',
    def: 'The appearance of an egg or embryo under the microscope — how its cells look and divide.',
    prose: 'Morphology is the visual assessment used in the lab: cell number and evenness at day 3, or the degree of expansion and cell quality in [[blastocyst-grading|blastocyst grading]] at day 5. It is quick and non-invasive. Its limits matter: an embryo that looks beautiful can still carry the wrong number of chromosomes, which is why [[pgt-a|PGT-A]] exists.',
    usage: ['Do the best-looking embryos always implant?', 'Not always. Appearance is a useful guide, but chromosomes and the uterine environment matter too.'],
    related: ['blastocyst-grading','cleavage','embryo','pgt-a','time-lapse'],
    source: 'https://en.wikipedia.org/wiki/Embryo_quality'
  },
  {
    id: 'assisted-hatching', term: 'Assisted hatching', section: 'lab',
    def: 'Using a laser to make a small opening in the embryo\'s outer shell to help it hatch before implantation.',
    prose: 'Before [[implantation|implantation]], a [[blastocyst|blastocyst]] must hatch out of the [[zona-pellucida|zona pellucida]]. Assisted hatching uses a laser to thin or open that shell. It was more common in earlier IVF practice, especially for older patients or frozen embryos, but evidence of benefit is now limited, so many clinics use it selectively or not at all.',
    usage: ['Will you laser the embryo before transfer?', 'Not routinely. We only consider assisted hatching in specific situations where the shell looks unusually thick.'],
    related: ['zona-pellucida','blastocyst','implantation','embryologist','vitrification'],
    source: 'https://en.wikipedia.org/wiki/Assisted_hatching'
  },
  {
    id: 'zona-pellucida', term: 'Zona pellucida', section: 'lab',
    def: 'The protective protein shell surrounding an egg and early embryo.',
    prose: 'The zona pellucida is the transparent outer coat around the [[oocyte|egg]] and early [[embryo|embryo]]. Sperm must bind to and penetrate it at [[fertilization|fertilization]]; in [[icsi|ICSI]] the needle goes straight through it. Later, the [[blastocyst|blastocyst]] must hatch out of this shell before it can implant. It also protects the embryo during [[vitrification|freezing]].',
    usage: ['What is the shell I keep hearing about?', 'That is the [[zona-pellucida|zona pellucida]] — it protects the egg and early embryo until it is time to hatch.'],
    related: ['oocyte','fertilization','icsi','blastocyst','assisted-hatching'],
    source: 'https://en.wikipedia.org/wiki/Zona_pellucida'
  },
  {
    id: 'vitrification', term: 'Vitrification', section: 'lab',
    def: 'Ultra-rapid freezing that turns embryo or egg water into a glass-like state instead of damaging ice crystals.',
    prose: 'Vitrification is the modern freezing method used for [[embryo|embryos]] and [[oocyte|eggs]]. Rapid cooling with cryoprotectants avoids the ice crystals that damaged cells with older slow-freezing methods. It is what makes [[freeze-all|freeze-all]] cycles, [[egg-freezing|egg freezing]] and donor egg banks practical. Frozen embryos are warmed for a [[frozen-embryo-transfer|frozen transfer]].',
    usage: ['Does freezing damage the embryos?', 'With [[vitrification|vitrification]] the survival rate is very high — the vast majority of good embryos survive warming.'],
    related: ['frozen-embryo-transfer','freeze-all','egg-freezing','embryo','blastocyst'],
    source: 'https://en.wikipedia.org/wiki/Vitrification'
  },

  // ── Genetics & Testing ────────────────────────────────────────
  {
    id: 'pgt', term: 'PGT', section: 'genetics',
    def: 'Preimplantation genetic testing: checking an embryo\'s chromosomes or genes before transfer.',
    prose: 'PGT covers the tests done on an embryo created by IVF. A few [[trophectoderm|trophectoderm]] cells are taken by [[biopsy|biopsy]] at the [[blastocyst|blastocyst]] stage and analysed. The main types are [[pgt-a|PGT-A]] for chromosome number, [[pgt-m|PGT-M]] for a known single-gene condition, and [[pgt-sr|PGT-SR]] for structural rearrangements. [[Genetic-counseling|Genetic counseling]] helps decide what is useful for you.',
    usage: ['Should we do genetic testing?', 'It depends on your history, age and priorities. A [[genetic-counseling|genetics appointment]] can walk through what PGT would and would not tell you.'],
    related: ['pgt-a','pgt-m','pgt-sr','biopsy','genetic-counseling','mosaicism'],
    source: 'https://www.asrm.org/topics/detail/preimplantation-genetic-testing/'
  },
  {
    id: 'pgt-a', term: 'PGT-A', section: 'genetics',
    def: 'Preimplantation genetic testing for aneuploidy — screening embryos for the wrong number of chromosomes.',
    prose: 'PGT-A looks for [[aneuploidy|aneuploidy]]: extra or missing chromosomes. Cells are taken from the [[trophectoderm|trophectoderm]] at [[biopsy|biopsy]] and screened. A "euploid" embryo has the expected 46 chromosomes; an aneuploid one is less likely to implant or may lead to miscarriage. The test is most useful in certain groups — notably older patients or those with recurrent loss — and it does not guarantee a baby.',
    usage: ['Does an aneuploid embryo definitely fail?', 'Not definitely — [[mosaicism|mosaicism]] and test limits mean results are not absolute. Your clinic will explain what your specific result means.'],
    related: ['pgt','aneuploidy','mosaicism','biopsy','blastocyst-grading'],
    source: 'https://www.asrm.org/topics/detail/preimplantation-genetic-testing/'
  },
  {
    id: 'pgt-m', term: 'PGT-M', section: 'genetics',
    def: 'Preimplantation genetic testing for monogenic disease — testing embryos for a specific inherited single-gene condition.',
    prose: 'PGT-M is used when one or both parents carry a known single-gene disorder such as cystic fibrosis, sickle cell disease or Huntington\'s disease. The lab builds a test around that family\'s specific variant and checks embryo cells at [[biopsy|biopsy]]. It requires careful [[genetic-counseling|genetic counseling]] and often [[carrier-screening|carrier screening]] of both partners first.',
    usage: ['We both carry cystic fibrosis — can IVF avoid it?', 'Yes, that is a typical reason for [[pgt-m|PGT-M]]. We will work with genetics to test only embryos that do not carry two copies.'],
    related: ['pgt','carrier-screening','genetic-counseling','biopsy','pgt-sr'],
    source: 'https://www.asrm.org/topics/detail/preimplantation-genetic-testing/'
  },
  {
    id: 'pgt-sr', term: 'PGT-SR', section: 'genetics',
    def: 'Preimplantation genetic testing for structural rearrangements, such as a balanced translocation.',
    prose: 'PGT-SR is for parents with a structural chromosome rearrangement — for example a balanced translocation where chromosomes have swapped pieces. The parent is healthy, but embryos can inherit unbalanced genetic material. PGT-SR identifies embryos with the balanced form, reducing the chance of [[miscarriage|miscarriage]] or a child with an unbalanced chromosome condition.',
    usage: ['I have a balanced translocation — what does that mean for embryos?', 'You are fine, but embryos can get an unbalanced set. [[pgt-sr|PGT-SR]] helps select the ones with the balanced arrangement.'],
    related: ['pgt','pgt-m','aneuploidy','miscarriage','genetic-counseling'],
    source: 'https://www.asrm.org/topics/detail/preimplantation-genetic-testing/'
  },
  {
    id: 'biopsy', term: 'Embryo biopsy', section: 'genetics',
    def: 'Removing a few cells from a blastocyst for genetic testing, without harming the embryo.',
    prose: 'At the [[blastocyst|blastocyst]] stage, the embryologist uses a laser to cut a few [[trophectoderm|trophectoderm]] cells from the embryo. Those cells are sent for [[pgt|PGT]]; the embryo is frozen by [[vitrification|vitrification]] while results come back. Because the sampled cells mostly become placenta, the procedure is designed to leave the [[inner-cell-mass|inner cell mass]] — the future baby — untouched.',
    usage: ['Does taking cells hurt the embryo?', 'It is a delicate but established step. The cells come from the part that becomes placenta, and embryos are frozen while we wait for results.'],
    related: ['trophectoderm','pgt','vitrification','inner-cell-mass','embryologist'],
    source: 'https://www.asrm.org/topics/detail/preimplantation-genetic-testing/'
  },
  {
    id: 'aneuploidy', term: 'Aneuploidy', section: 'genetics',
    def: 'Having an abnormal number of chromosomes — one or more extra or missing.',
    prose: 'Most human cells have 46 chromosomes. Aneuploidy means there is an extra or missing one — trisomy 21, for example, is three copies of chromosome 21. It is common in early human embryos and becomes more common with maternal age. Aneuploid embryos are less likely to implant and are a major cause of [[miscarriage|early loss]]. [[PGT-A|PGT-A]] screens for this.',
    usage: ['Is this why miscarriages happen?', 'Often, yes. Chromosome errors are the most common cause of early pregnancy loss, and the risk rises with age.'],
    related: ['pgt-a','mosaicism','miscarriage','egg-freezing','blastocyst'],
    source: 'https://en.wikipedia.org/wiki/Aneuploidy'
  },
  {
    id: 'mosaicism', term: 'Mosaicism', section: 'genetics',
    def: 'A mixed embryo, where some cells have normal chromosomes and others do not.',
    prose: 'A mosaic embryo contains a mixture of cell lines — some with the expected chromosomes, some with an extra or missing one. A [[biopsy|biopsy]] samples only a handful of [[trophectoderm|trophectoderm]] cells, so the result may not represent the whole embryo. This is one reason a [[pgt-a|PGT-A]] result can be reported as "mosaic" and why clinics may still consider transferring certain mosaic embryos after counseling.',
    usage: ['What does "mosaic" on the report mean?', 'The sample had a mix of normal and abnormal cells. It does not automatically mean the baby would be affected — genetics will go through it with you.'],
    related: ['pgt-a','biopsy','trophectoderm','aneuploidy','genetic-counseling'],
    source: 'https://www.asrm.org/topics/detail/preimplantation-genetic-testing/'
  },
  {
    id: 'carrier-screening', term: 'Carrier screening', section: 'genetics',
    def: 'Blood or saliva testing to find out whether you carry a gene for a recessive condition.',
    prose: 'Carrier screening checks both partners for variants in genes linked to recessive conditions, such as cystic fibrosis or spinal muscular atrophy. If both carry the same condition, each child has a chance of being affected. IVF with [[pgt-m|PGT-M]] can then be an option. Screening is often done before treatment begins so there is time for [[genetic-counseling|counselling]].',
    usage: ['Why did you ask for a blood test before starting?', 'It is [[carrier-screening|carrier screening]] — if you both carry the same recessive gene, we can plan testing of embryos from the start.'],
    related: ['pgt-m','genetic-counseling','pgt','sperm','oocyte'],
    source: 'https://www.nhs.uk/conditions/pregnancy-and-baby/carrier-screening/'
  },
  {
    id: 'genetic-counseling', term: 'Genetic counseling', section: 'genetics',
    def: 'A specialist conversation that explains genetic risks, testing options and what results actually mean.',
    prose: 'A genetic counsellor translates family history and test results into decisions you can actually make. Before IVF they may discuss [[carrier-screening|carrier screening]], [[pgt-m|PGT-M]] for a known condition, or the limits of [[pgt-a|PGT-A]] and [[mosaicism|mosaic results]]. They do not tell you what to do — they make the choices clearer.',
    usage: ['Do we need to see genetics?', 'If there is a known condition, a rearrangement, or an unusual screening result, it is very helpful. Otherwise your clinic can decide with you.'],
    related: ['pgt','pgt-m','pgt-sr','carrier-screening','mosaicism'],
    source: 'https://www.nhs.uk/conditions/genetic-counselling/'
  },

  // ── The Transfer ──────────────────────────────────────────────
  {
    id: 'embryo-transfer', term: 'Embryo transfer', section: 'transfer',
    def: 'The procedure where a thin catheter places an embryo into the uterus through the cervix.',
    prose: 'Embryo transfer is the final step of the IVF lab-to-body handoff. With a full bladder and ultrasound guidance, the clinician passes a soft [[transfer-catheter|catheter]] through the cervix and deposits the [[embryo|embryo]] gently into the uterine cavity. It is usually painless and takes minutes. The embryo then needs to reach a receptive [[endometrium|lining]] and [[implantation|implant]].',
    usage: ['Will I feel it?', 'Most people feel very little — similar to a smear test. We will show you the embryo on the ultrasound screen before we place it.'],
    related: ['fresh-transfer','frozen-embryo-transfer','transfer-catheter','endometrium','implantation','mock-transfer'],
    source: 'https://www.nhs.uk/conditions/ivf/what-happens/'
  },
  {
    id: 'fresh-transfer', term: 'Fresh transfer', section: 'transfer',
    def: 'Transferring an embryo in the same cycle as egg retrieval, usually two to five days later.',
    prose: 'A fresh transfer uses an embryo created and cultured in the same cycle as [[egg-retrieval|retrieval]]. It avoids freezing, but the uterine environment may be affected by [[ovarian-stimulation|stimulation]] and high hormone levels. If the response is very high, the lining is poor, or OHSS risk is significant, the clinic may recommend [[freeze-all|freeze-all]] instead.',
    usage: ['Can we transfer this cycle?', 'Your response is high, so we are leaning toward freezing and doing a [[frozen-embryo-transfer|frozen transfer]] next cycle for a calmer lining.'],
    related: ['embryo-transfer','frozen-embryo-transfer','ovarian-stimulation','freeze-all','ohss'],
    source: 'https://www.hfea.gov.uk/treatments/fertility-treatment/ivf-treatment/'
  },
  {
    id: 'frozen-embryo-transfer', term: 'Frozen embryo transfer', section: 'transfer',
    def: 'Transferring a thawed embryo in a later cycle, with the uterine lining prepared by hormones.',
    prose: 'A frozen embryo transfer (FET) uses an embryo preserved by [[vitrification|vitrification]] in an earlier cycle. The uterus is prepared with [[endometrial-preparation|oestrogen and progesterone]], and timing is matched to the age of the embryo. FET is common after [[freeze-all|freeze-all]], after genetic testing, and for subsequent attempts using remaining frozen embryos.',
    usage: ['Why wait a month if the embryo is already frozen?', 'So the [[endometrium|lining]] is prepared and timed precisely — that can be better than transferring straight after stimulation.'],
    related: ['vitrification','endometrial-preparation','embryo-transfer','freeze-all','progesterone'],
    source: 'https://www.nhs.uk/conditions/ivf/what-happens/'
  },
  {
    id: 'endometrial-preparation', term: 'Endometrial preparation', section: 'transfer',
    def: 'Hormone treatment to build and time the uterine lining for a frozen embryo transfer.',
    prose: 'Before a [[frozen-embryo-transfer|frozen transfer]], oestrogen is given to thicken the [[endometrium|endometrium]], monitored by ultrasound. Once the lining is ready, [[progesterone|progesterone]] is started to make it receptive — a process called "priming" or "secretory transformation". The transfer is scheduled to match the developmental stage of the thawed embryo at the [[window-of-implantation|window of implantation]].',
    usage: ['Why the estrogen patches?', 'They build the [[endometrium|lining]]. When it is thick enough we add progesterone, and that tells us when to transfer.'],
    related: ['endometrium','progesterone','window-of-implantation','frozen-embryo-transfer','era'],
    source: 'https://www.hfea.gov.uk/treatments/fertility-treatment/ivf-treatment/'
  },
  {
    id: 'progesterone', term: 'Progesterone', section: 'transfer',
    def: 'The hormone that makes the uterine lining receptive and supports early pregnancy.',
    prose: 'Progesterone is the "pregnancy hormone". After ovulation it converts the [[endometrium|lining]] into a secretory, receptive state and maintains it in early pregnancy. In IVF it is given as pessaries, injections or tablets — especially in a [[frozen-embryo-transfer|frozen transfer]], where the body makes little of its own. It is often continued until the pregnancy test or beyond.',
    usage: ['How long do I need the progesterone pessaries?', 'Usually until your [[pregnancy-test|test]] and sometimes a little longer — stopping early can affect the lining\'s support.'],
    related: ['endometrial-preparation','implantation','luteal-support','frozen-embryo-transfer','endometrium'],
    source: 'https://en.wikipedia.org/wiki/Progesterone'
  },
  {
    id: 'window-of-implantation', term: 'Window of implantation', section: 'transfer',
    def: 'The short window in each cycle when the uterine lining is ready to accept an embryo.',
    prose: 'The window of implantation is the limited period — roughly six to ten days after ovulation — when the [[endometrium|endometrium]] is receptive to a [[blastocyst|blastocyst]]. Outside that window, even a good embryo may not attach. In IVF the timing is set by hormones and the embryo\'s stage. The [[era|ERA]] test was proposed as a way to check whether an individual\'s window is shifted.',
    usage: ['Is my lining receptive on transfer day?', 'We time progesterone to put you in the middle of that window — that is the whole point of [[endometrial-preparation|preparation]].'],
    related: ['implantation','endometrium','progesterone','era','embryo-transfer'],
    source: 'https://en.wikipedia.org/wiki/Implantation_(human)'
  },
  {
    id: 'era', term: 'ERA', section: 'transfer',
    def: 'Endometrial receptivity array: a biopsy-based test that claims to identify a shifted implantation window.',
    prose: 'The ERA takes a small sample of the [[endometrium|endometrium]] in a mock cycle and analyses gene expression to estimate the [[window-of-implantation|window of implantation]]. The idea is to personalise progesterone timing for a later [[frozen-embryo-transfer|frozen transfer]]. Evidence for benefit is mixed, so it is not offered routinely everywhere — ask your clinic what the test would change for you.',
    usage: ['Should I do the ERA before transfer?', 'It is an option if you have had repeated failures with good embryos, but the evidence is mixed. We can talk through whether it would change your plan.'],
    related: ['window-of-implantation','endometrium','endometrial-preparation','frozen-embryo-transfer','implantation'],
    source: 'https://en.wikipedia.org/wiki/Endometrial_receptivity_array'
  },
  {
    id: 'mock-transfer', term: 'Mock transfer', section: 'transfer',
    def: 'A practice run of the embryo transfer, done before the real one to check the route through the cervix.',
    prose: 'A mock transfer is a rehearsal: a small catheter is passed through the cervix into the uterus before any embryo exists. It shows the clinician the angle and length of the canal, which can make the real [[embryo-transfer|transfer]] smoother. It may be done in the stim cycle or before a [[frozen-embryo-transfer|frozen transfer]], especially if the cervix is difficult.',
    usage: ['Why are you doing a practice transfer?', 'It lets us map the route now, so the actual transfer with your embryo is gentle and straightforward.'],
    related: ['embryo-transfer','transfer-catheter','cervix','frozen-embryo-transfer'],
    source: 'https://www.hfea.gov.uk/about-ivf/what-happens-during-ivf/'
  },
  {
    id: 'transfer-catheter', term: 'Transfer catheter', section: 'transfer',
    def: 'The thin, soft tube loaded with the embryo and used to place it in the uterus.',
    prose: 'The transfer catheter is a fine flexible tube, loaded with a tiny drop of fluid containing the [[embryo|embryo]]. The clinician threads it through the cervix under ultrasound guidance and releases the embryo into the uterine cavity. The catheter is checked afterwards to confirm the embryo was not retained. Some clinics use a rigid "outer sheath" to make the passage easier.',
    usage: ['How big is the catheter?', 'Very thin and soft — the embryo sits in a microscopic drop of fluid at the tip.'],
    related: ['embryo-transfer','mock-transfer','embryo','embryologist'],
    source: 'https://www.hfea.gov.uk/about-ivf/what-happens-during-ivf/'
  },
  {
    id: 'luteal-support', term: 'Luteal support', section: 'transfer',
    def: 'Hormone supplementation after egg retrieval or transfer to support the uterine lining.',
    prose: 'Luteal support means giving [[progesterone|progesterone]] (and sometimes a little oestrogen) after [[egg-retrieval|retrieval]] or [[embryo-transfer|transfer]]. Stimulation and retrieval can reduce the body\'s own progesterone, so supplementation helps maintain the [[endometrium|lining]] while the embryo waits to [[implantation|implant]]. It is a routine, if easily overlooked, part of IVF.',
    usage: ['Do I keep taking the pessaries after transfer?', 'Yes — that is your [[luteal-support|luteal support]]. We will tell you exactly when it is safe to stop.'],
    related: ['progesterone','implantation','fresh-transfer','embryo-transfer','endometrium'],
    source: 'https://www.nhs.uk/conditions/ivf/what-happens/'
  },
  {
    id: 'cervix', term: 'Cervix', section: 'transfer',
    def: 'The lower opening of the uterus that the transfer catheter passes through.',
    prose: 'The cervix is the narrow lower part of the uterus leading to the vagina. For an [[embryo-transfer|embryo transfer]], the [[transfer-catheter|catheter]] is guided through it into the uterine cavity. Its angle can vary, which is why a [[mock-transfer|mock transfer]] may be done first. None of this involves cutting — it is a natural opening.',
    usage: ['Will they need to dilate my cervix?', 'Usually no — the catheter is very fine and passes through gently.'],
    related: ['embryo-transfer','mock-transfer','transfer-catheter','endometrium'],
    source: 'https://en.wikipedia.org/wiki/Cervix'
  },

  // ── Outcomes & Numbers ────────────────────────────────────────
  {
    id: 'pregnancy-test', term: 'Pregnancy test', section: 'outcomes',
    def: 'A blood or urine test for hCG, done about two weeks after transfer to see if implantation occurred.',
    prose: 'The pregnancy test measures hCG, the hormone produced after [[implantation|implantation]]. A blood test is usually done 9–14 days after [[embryo-transfer|transfer]], depending on embryo age. Testing too early risks a false negative, and a faint early positive can be a [[chemical-pregnancy|chemical pregnancy]]. The number is repeated to see whether it rises appropriately.',
    usage: ['Can I test at home tomorrow?', 'You can, but a blood test on the appointed day is more reliable — home tests can be misleading with IVF medications.'],
    related: ['implantation','chemical-pregnancy','clinical-pregnancy','embryo-transfer','pregnancy-rate'],
    source: 'https://www.nhs.uk/conditions/pregnancy-and-baby/pregnancy-test/'
  },
  {
    id: 'chemical-pregnancy', term: 'Chemical pregnancy', section: 'outcomes',
    def: 'A very early pregnancy loss detected only by a positive hCG test, before an ultrasound can see anything.',
    prose: 'A chemical pregnancy is a pregnancy that registers on a blood or urine test but stops very early, usually before five weeks. It is often due to chromosome problems in the embryo. It is common — and it is one reason a single [[pregnancy-test|test result]] is not the same as an ongoing pregnancy. Clinics distinguish it from a [[clinical-pregnancy|clinical pregnancy]] seen on ultrasound.',
    usage: ['The test was positive but now it is falling — what happened?', 'This looks like a [[chemical-pregnancy|chemical pregnancy]] — an early loss that the test picked up before an ultrasound could.'],
    related: ['pregnancy-test','clinical-pregnancy','miscarriage','aneuploidy','implantation'],
    source: 'https://www.nhs.uk/conditions/miscarriage/'
  },
  {
    id: 'clinical-pregnancy', term: 'Clinical pregnancy', section: 'outcomes',
    def: 'A pregnancy confirmed by ultrasound — usually a gestational sac with a fetal pole and heartbeat.',
    prose: 'Clinical pregnancy is the point where an ultrasound can see the pregnancy in the uterus, typically at 5–6 weeks. It is more meaningful than a positive [[pregnancy-test|test]] alone, but it is still not the same as a live birth: losses can happen later. Clinics report this number separately from [[live-birth-rate|live birth rates]].',
    usage: ['Is it official now?', 'We can see a sac and a heartbeat — that is a [[clinical-pregnancy|clinical pregnancy]]. We will keep scanning as needed.'],
    related: ['pregnancy-test','chemical-pregnancy','live-birth-rate','miscarriage','pregnancy-rate'],
    source: 'https://www.hfea.gov.uk/about-ivf/ivf-success-rates/'
  },
  {
    id: 'live-birth-rate', term: 'Live birth rate', section: 'outcomes',
    def: 'The percentage of treatment cycles or transfers that result in a baby being born.',
    prose: 'Live birth rate is the number that matters most: out of 100 cycles (or transfers), how many resulted in a baby born. It is lower than [[pregnancy-rate|pregnancy rate]] because not every pregnancy continues. Rates depend heavily on age, embryo quality, clinic and whether you count per cycle or per transfer. [[cumulative-live-birth-rate|Cumulative rates]] from one egg collection tell a fuller story.',
    usage: ['The clinic quotes 60% — does that mean I will have a baby?', 'It is a population average for your age group, not a prediction. Ask whether it is per cycle or per transfer, and what the [[cumulative-live-birth-rate|cumulative rate]] is.'],
    related: ['pregnancy-rate','cumulative-live-birth-rate','success-rate','clinical-pregnancy','miscarriage'],
    source: 'https://www.hfea.gov.uk/about-ivf/ivf-success-rates/'
  },
  {
    id: 'cumulative-live-birth-rate', term: 'Cumulative live birth rate', section: 'outcomes',
    def: 'The chance of a baby across all transfers that come from a single egg collection.',
    prose: 'One [[egg-retrieval|egg retrieval]] can produce several embryos, used over multiple [[frozen-embryo-transfer|frozen transfers]]. The cumulative live birth rate adds those attempts together: the chance of having a baby from that one retrieval, rather than from a single transfer. It is a more honest number than a per-transfer rate, but it takes longer to observe and is reported differently by different registers.',
    usage: ['If the first transfer fails, is it over?', 'Not necessarily — frozen embryos from the same collection can be used again. Ask about the [[cumulative-live-birth-rate|cumulative rate]] for your age group.'],
    related: ['live-birth-rate','egg-retrieval','frozen-embryo-transfer','vitrification','success-rate'],
    source: 'https://www.hfea.gov.uk/about-ivf/ivf-success-rates/'
  },
  {
    id: 'pregnancy-rate', term: 'Pregnancy rate', section: 'outcomes',
    def: 'The percentage of cycles where a pregnancy test is positive — a softer measure than live birth.',
    prose: 'Pregnancy rate counts positive [[pregnancy-test|pregnancy tests]], often per cycle or per transfer. Because it includes [[chemical-pregnancy|chemical pregnancies]] and pregnancies that later miscarry, it sounds better than [[live-birth-rate|live birth rate]]. When comparing clinics, always ask which denominator is used and whether the figure is a pregnancy or a birth.',
    usage: ['Why is their pregnancy rate higher than their birth rate?', 'Because some early pregnancies do not continue. [[live-birth-rate|Live birth rate]] is the more meaningful comparison.'],
    related: ['pregnancy-test','live-birth-rate','chemical-pregnancy','success-rate'],
    source: 'https://www.hfea.gov.uk/about-ivf/ivf-success-rates/'
  },
  {
    id: 'implantation-rate', term: 'Implantation rate', section: 'outcomes',
    def: 'The percentage of transferred embryos that successfully implant.',
    prose: 'Implantation rate is the share of transferred [[embryo|embryos]] that implant, sometimes measured by early hCG or by ultrasound sacs per embryo. It is a lab-facing measure, useful for comparing protocols, but it does not tell you whether the pregnancy continued. Per-transfer [[live-birth-rate|live birth rate]] matters more to patients.',
    usage: ['What was our implantation rate?', 'One sac from one embryo — but that single [[implantation|implantation]] is what leads to an ongoing pregnancy.'],
    related: ['implantation','embryo-transfer','live-birth-rate','endometrium','blastocyst'],
    source: 'https://www.hfea.gov.uk/about-ivf/ivf-success-rates/'
  },
  {
    id: 'miscarriage', term: 'Miscarriage', section: 'outcomes',
    def: 'The loss of a pregnancy before 20 weeks, most often caused by chromosome errors in the embryo.',
    prose: 'Miscarriage is common in all pregnancies and especially in early IVF pregnancies. The most frequent cause is an [[aneuploidy|chromosome error]] that makes development non-viable. Risk rises with age and is generally similar for IVF and naturally conceived pregnancies of the same age. [[PGT-A|PGT-A]] can reduce some risks but cannot eliminate them.',
    usage: ['Is this because of the IVF?', 'Usually not — chromosome errors are the most common cause, and the risk is similar for any pregnancy at your age.'],
    related: ['aneuploidy','chemical-pregnancy','pgt-a','clinical-pregnancy','live-birth-rate'],
    source: 'https://www.nhs.uk/conditions/miscarriage/'
  },
  {
    id: 'ectopic-pregnancy', term: 'Ectopic pregnancy', section: 'outcomes',
    def: 'A pregnancy that implants outside the uterus, most often in a fallopian tube.',
    prose: 'An ectopic pregnancy happens when a pregnancy implants outside the uterine cavity, usually in a fallopian tube. It cannot develop normally and can be dangerous, so it needs urgent treatment. IVF slightly raises the risk compared with natural conception, and it is one reason early scans are carefully timed. Symptoms include pain and bleeding — clinics give clear guidance on what to watch for.',
    usage: ['The scan did not find the sac in the uterus — what now?', 'We need to check urgently for an [[ectopic-pregnancy|ectopic pregnancy]]. Our team will explain the next steps right away.'],
    related: ['implantation','clinical-pregnancy','pregnancy-test','embryo-transfer'],
    source: 'https://www.nhs.uk/conditions/ectopic-pregnancy/'
  },
  {
    id: 'success-rate', term: 'Success rate', section: 'outcomes',
    def: 'A headline percentage — useful for comparisons only when you know the age group and denominator behind it.',
    prose: 'Clinics quote success rates, but the number means little without context. Is it per cycle, per transfer, or [[cumulative-live-birth-rate|cumulative]]? Does it mean a positive test or a [[live-birth-rate|live birth]]? Which ages are included? National registers are the fairest comparison. Ask your clinic exactly how their number is built before you compare it with someone else\'s.',
    usage: ['Clinic A says 70%, clinic B says 45% — why?', 'They may be counting different things. Ask whether these are birth rates, by age, and per cycle or per transfer.'],
    related: ['live-birth-rate','cumulative-live-birth-rate','pregnancy-rate','clinical-pregnancy'],
    source: 'https://www.hfea.gov.uk/about-ivf/ivf-success-rates/'
  },

  // ── Risks, Choices & Care ─────────────────────────────────────
  {
    id: 'ohss', term: 'OHSS', section: 'choices',
    def: 'Ovarian hyperstimulation syndrome — an exaggerated response to stimulation drugs, causing swelling and fluid shifts.',
    prose: 'OHSS is a possible complication of [[ovarian-stimulation|stimulation]], where the ovaries over-respond and fluid moves out of the bloodstream into the abdomen. Mild cases cause bloating and discomfort; severe cases are rare but serious. Risk is higher with high [[fsh|FSH]] doses, many [[follicle|follicles]], high oestradiol and a [[trigger-shot|hCG trigger]]. [[GnRH-antagonist|Antagonist]] protocols, [[freeze-all|freeze-all]] and an agonist trigger lower the risk.',
    usage: ['I am very bloated and gained 3kg since retrieval — is that normal?', 'Some bloating is common, but let us check you for [[ohss|OHSS]] today. Call straight away if you feel breathless or faint.'],
    related: ['ovarian-stimulation','fsh','trigger-shot','freeze-all','egg-retrieval'],
    source: 'https://www.nhs.uk/conditions/ovarian-hyperstimulation-syndrome-ohss/'
  },
  {
    id: 'multiple-pregnancy', term: 'Multiple pregnancy', section: 'choices',
    def: 'A pregnancy with more than one fetus — mainly a risk when more than one embryo is transferred.',
    prose: 'Transferring two embryos raises the chance of twins but also the risk of miscarriage, premature birth and complications for both babies. Because of this, many clinics and regulators recommend single [[embryo-transfer|embryo transfer]], especially with good-quality [[blastocyst|blastocysts]]. The number of embryos transferred should be part of the discussion before treatment, not on the day.',
    usage: ['Would two embryos give us a better chance?', 'It can raise the per-transfer rate, but it also raises the chance of [[multiple-pregnancy|twins]] and the risks that come with it — we will talk through the trade-off.'],
    related: ['embryo-transfer','blastocyst','live-birth-rate','miscarriage','embryo'],
    source: 'https://www.hfea.gov.uk/about-ivf/risks-and-complications/'
  },
  {
    id: 'donor-eggs', term: 'Donor eggs', section: 'choices',
    def: 'Eggs from a screened donor, fertilised with a partner\'s or donor sperm to create an embryo for someone else.',
    prose: 'Donor eggs are used when someone\'s own [[oocyte|oocytes]] are unavailable or unlikely to work — for example because of age, premature ovarian insufficiency or genetic risk. Donors are screened and matched. The resulting [[embryo|embryos]] are created by [[ivf|IVF]] and transferred to the recipient after [[endometrial-preparation|endometrial preparation]]. The genetic contribution comes from the donor and the sperm source.',
    usage: ['Would our child be genetically related to us?', 'With [[donor-eggs|donor eggs]], the child would inherit from the egg donor and the sperm provider. We can talk through what that means for your family.'],
    related: ['oocyte','egg-freezing','endometrial-preparation','donor-sperm','embryo'],
    source: 'https://www.hfea.gov.uk/treatments/fertility-treatment/egg-donation/'
  },
  {
    id: 'donor-sperm', term: 'Donor sperm', section: 'choices',
    def: 'Sperm from a screened donor, used when a partner\'s sperm is not usable or there is no male partner.',
    prose: 'Donor sperm is used for severe male-factor infertility, after failed [[icsi|ICSI]], for single parents by choice, or where there is a risk of passing on a genetic condition. Donors are screened for infections and hereditary risks. Fertilisation is by [[insemination|IVF]] or [[icsi|ICSI]], depending on the sample and circumstances.',
    usage: ['How is a donor chosen?', 'Through a licensed service, with screening and matching criteria. We will discuss what information is available and what is anonymous.'],
    related: ['sperm','icsi','carrier-screening','donor-eggs','fertilization'],
    source: 'https://www.hfea.gov.uk/treatments/fertility-treatment/sperm-donation/'
  },
  {
    id: 'embryo-donation', term: 'Embryo donation', section: 'choices',
    def: 'Giving unused frozen embryos to another person or couple for a pregnancy attempt.',
    prose: 'After a family is complete, some people choose to donate remaining frozen [[embryo|embryos]]. Recipients go through [[endometrial-preparation|endometrial preparation]] and a [[frozen-embryo-transfer|frozen transfer]]. Legal and consent rules differ by country, and donors usually work through a licensed clinic. The embryos are genetically related to the people who created them, not the recipients.',
    usage: ['What happens to leftover embryos?', 'You can store them, discard them, or consider [[embryo-donation|embryo donation]] — the decision is yours and your clinic will guide you through consent.'],
    related: ['embryo','vitrification','frozen-embryo-transfer','donor-eggs','donor-sperm'],
    source: 'https://www.hfea.gov.uk/treatments/fertility-treatment/embryo-donation/'
  },
  {
    id: 'surrogacy', term: 'Surrogacy', section: 'choices',
    def: 'Arranging for another person to carry a pregnancy created with an embryo from the intended parents.',
    prose: 'In gestational surrogacy, an embryo made from the intended parents\' or donors\' gametes is transferred to a surrogate who carries the pregnancy. The surrogate does not usually contribute genetically. IVF is central to the process: [[ivf|creating the embryo]], [[embryo-transfer|transferring]] it, and careful legal and medical screening. Rules vary widely by country — in the UK, for example, surrogacy is altruistic and regulated.',
    usage: ['Is surrogacy an option here?', 'It depends on where you live and local law. We can refer you for specialist legal advice before anything medical happens.'],
    related: ['ivf','embryo-transfer','donor-eggs','donor-sperm','endometrial-preparation'],
    source: 'https://www.hfea.gov.uk/treatments/fertility-treatment/surrogacy/'
  },
  {
    id: 'egg-freezing', term: 'Egg freezing', section: 'choices',
    def: 'Cryopreserving eggs for use in a future IVF cycle.',
    prose: 'Egg freezing stores unfertilised [[oocyte|oocytes]] using [[vitrification|vitrification]]. eggs are collected after [[ovarian-stimulation|stimulation]] and [[egg-retrieval|retrieval]], then frozen. Later, they are warmed and fertilised with [[icsi|ICSI]] (which works best with frozen eggs) to create [[embryo|embryos]]. It is a way of preserving fertility, but it does not guarantee a future baby — age at freezing still matters.',
    usage: ['If I freeze eggs now, can I just use them later?', 'You will still need an IVF cycle later: warming, [[icsi|ICSI]], culture and [[embryo-transfer|transfer]]. Freezing preserves the eggs, not a pregnancy.'],
    related: ['oocyte','vitrification','ovarian-stimulation','icsi','social-freezing','fertility-preservation'],
    source: 'https://www.hfea.gov.uk/treatments/fertility-treatment/egg-freezing/'
  },
  {
    id: 'social-freezing', term: 'Social freezing', section: 'choices',
    def: 'Electively freezing eggs to preserve fertility while delaying childbearing.',
    prose: 'Social (elective) egg freezing is chosen when someone wants to delay pregnancy — for career, relationship or health reasons. Because egg quantity and chromosome quality decline with age, freezing at a younger age tends to give better odds. It involves the same [[ovarian-stimulation|stimulation]] and [[egg-retrieval|retrieval]] as IVF, and later [[icsi|ICSI]] with the stored eggs. It is fertility preservation, not a guarantee.',
    usage: ['Does freezing at 35 give me the same chance as at 30?', 'Not quite — age at the time of freezing is the biggest predictor. A specialist can give you age-specific estimates before you decide.'],
    related: ['egg-freezing','fertility-preservation','oocyte','aneuploidy','vitrification'],
    source: 'https://www.asrm.org/topics/detail/egg-freezing/'
  },
  {
    id: 'fertility-preservation', term: 'Fertility preservation', section: 'choices',
    def: 'Saving eggs, sperm, embryos or ovarian tissue before something (often medical treatment) affects fertility.',
    prose: 'Fertility preservation is the overarching term for protecting future fertility. It may mean [[egg-freezing|egg freezing]], embryo freezing after [[ivf|IVF]], sperm banking, or ovarian tissue freezing before chemotherapy, radiation or surgery. The key is timing: a conversation before treatment starts gives more options than one afterwards. [[Social-freezing|Elective freezing]] is the non-medical version.',
    usage: ['Should we talk about this before chemo starts?', 'Yes — the best options are available before treatment. We can arrange an urgent fertility appointment this week.'],
    related: ['egg-freezing','social-freezing','ivf','vitrification','donor-sperm'],
    source: 'https://www.nhs.uk/conditions/fertility-preservation/'
  }
];

// Safety net: normalise any stray ids and build lookup maps.
export const termById = Object.fromEntries(terms.map(t => [t.id, t]));
export const sectionById = Object.fromEntries(sections.map(s => [s.id, s]));
