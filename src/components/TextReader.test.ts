// Herkunft: @lernapps/app-templates 0.43.0, explainer/examples/franzoesisch/src/components/TextReader.test.ts (K-16, dünne Hülle; nicht ändern, Plattform-Komponente).
import { expect, test } from "vite-plus/test";
import { AnnotatedText, type Category } from "@lernapps/app-templates/explainer/components/annotated-text";

test("it is the runtime's AnnotatedText", () => {
  const categories: Category[] = [{ id: "figure", name: "Figure" }];
  expect(AnnotatedText.name).toBe("AnnotatedText");
  expect(categories).toHaveLength(1);
});
