import about from "../../data/profile.json";
export default function aboutHandler(req, res) {
  res.status(200).json({
    title: about.title,
    intro: about.intro,
    toolsIntro: about.toolsIntro,
    tools: about.tools,
    passion: about.passion,
    approach: about.approach
  });
}
