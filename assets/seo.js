export function updateSearchData(path, page, base, company, service) {
  if (["razongroup.kz","www.razongroup.kz"].includes(location.hostname)) {
    import("./analytics.js?v=6").then(m => m.visit()).catch(() => {});
  }
  const url = new URL(path === "/" ? "" : path.slice(1) + "/", base).href;
  const home = base.href;
  const provider = { "@id": home + "#organization" };
  const graph = [{
    ...provider, "@type": "Organization", name: "Razon Group", legalName: company.name,
    url: home, logo: new URL("assets/images/logo-razon-group.png", base).href,
    telephone: company.phone, email: company.email,
    address: { "@type": "PostalAddress", addressCountry: "KZ", addressLocality: "Астана",
      streetAddress: company.street.replace(/^Астана, /, "") + ", " + company.office }
  }];
  if (path !== "/") {
    const steps = [["Главная", home]];
    if (path === "/raschet-stoimosti-perevozki") {
      steps.push(["Услуги", new URL("services/", base).href]);
      graph.push({"@type":"Service","@id":url+"#service",url,provider,
        name:"Расчёт стоимости железнодорожной перевозки",description:page.description});
    }
    if (service) {
      steps.push(["Услуги", new URL("services/", base).href]);
      graph.push({ "@type": "Service", "@id": url + "#service", url,
        name: service.title, serviceType: service.title, description: service.lead, provider });
    }
    steps.push([service?.title || document.querySelector("main h1").textContent.trim(), url]);
    graph.push({ "@type": "BreadcrumbList", itemListElement: steps.map(([name,item], i) =>
      ({ "@type": "ListItem", position: i + 1, name, item })) });
  }
  const node = document.getElementById("rg-schema") || document.createElement("script");
  node.id = "rg-schema";
  node.type = "application/ld+json";
  node.textContent = JSON.stringify({"@context":"https://schema.org", "@graph":graph}).replaceAll("<", "\\u003c");
  if (!node.isConnected) document.head.append(node);
  const tags = { "og:title": page.title, "og:description": page.description, "og:url": url,
    "og:type": "website", "og:site_name": "Razon Group",
    "og:image": new URL(page.image || "assets/images/hero.webp", base).href };
  for (const [property,content] of Object.entries(tags)) {
    const tag = document.querySelector('meta[property="' + property + '"]') || document.createElement("meta");
    tag.setAttribute("property",property);
    tag.content = content;
    if (!tag.isConnected) document.head.append(tag);
  }
}
