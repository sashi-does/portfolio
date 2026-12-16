import Heading from "../ui/heading";
import Tabs from "../ui/tabs";
import GitHub from "./github";
import LeetCode from "./leetcode";

export default function Heatmap() {
  return (
    <section className="py-12">
      <Heading>Activity</Heading>
      <Tabs
        tabs={[
          {
            label: "GitHub",
            href: "https://github.com/sashi-does",
            hrefLabel: "github.com/sashi-does",
            content: <GitHub />,
          },
          {
            label: "LeetCode",
            href: "https://leetcode.com/u/sashi-does/",
            hrefLabel: "leetcode.com/u/sashi-does",
            content: <LeetCode />,
          },
        ]}
      />
    </section>
  );
}
