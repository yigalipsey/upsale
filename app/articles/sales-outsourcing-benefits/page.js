import React from "react";
import NewNavbar from "../../components/NewNavbar";
import FooterWithContact from "../../components/FooterWithContact";
import Pattern from "../../components/Pattern";
import ArticleRenderer from "../../components/ArticleRenderer";
import CallToAction from "../../components/CallToAction";
import RelatedArticlesSection from "../../components/RelatedArticlesSection";
import articleData from "../../data/articles/sales-outsourcing-benefits.json";

export const metadata = {
  title: articleData.metadata.seo.title,
  description: articleData.metadata.seo.description,
  keywords: articleData.metadata.seo.keywords,
  openGraph: {
    title: articleData.metadata.seo.title,
    description: articleData.metadata.seo.description,
    url: `https://upsaleil.com/articles/${articleData.id}`,
    siteName: "Upsale",
    images: [
      {
        url: articleData.metadata.image,
        width: 1200,
        height: 630,
        alt: articleData.title,
      },
    ],
    locale: "he_IL",
    type: "article",
  },
  alternates: {
    canonical: `https://upsaleil.com/articles/${articleData.id}`,
  },
};

const SalesOutsourcingBenefitsPage = () => {
  return (
    <div className="min-h-screen bg-white" dir="rtl">
      <NewNavbar />

      {/* כותרת המאמר */}
      <div className="relative text-white py-16 px-6 lg:px-24 overflow-hidden">
        <Pattern />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-3xl lg:text-4xl font-bold mb-6">
            {articleData.title}
          </h1>
        </div>
      </div>

      {/* תוכן המאמר */}
      <div className="py-16 px-6 lg:px-24">
        <ArticleRenderer articleData={articleData} />
        <RelatedArticlesSection currentArticleId={articleData.id} />
      </div>

      <div className="pb-24 md:pb-32">
        <CallToAction />
      </div>


      <FooterWithContact />
    </div>
  );
};

export default SalesOutsourcingBenefitsPage;
