'use client'

import { useState, useMemo } from 'react'
import PortfolioHero from '../../components/portfolio/portfolio-hero'
import CategoryFilter from '../../components/portfolio/category-filter'
import ProjectGrid from '../../components/portfolio/project-grid'
import ImpactMetrics from '../../components/portfolio/impact-metrics'
import ClientLogos from '../../components/portfolio/client-logos'
import { usePortfolio } from '../../core/hooks/use-portfolio'

export default function PortfolioPage() {
  const { projects, categories, loading } = usePortfolio()
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory
      const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      return matchesCategory && matchesSearch
    })
  }, [projects, selectedCategory, searchQuery])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spiritual-loading">Loading Sacred Work...</div>
      </div>
    )
  }

  return (
    <div className="portfolio-container">
      <PortfolioHero 
        title="Sacred Work Portfolio"
        subtitle="Brands Built with Faith, Discipline, and Truth"
        stats={projects.length}
      />
      
      <ImpactMetrics />
      
      <ClientLogos />
      
      <section className="portfolio-filters">
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
      </section>

      <section className="portfolio-projects">
        <ProjectGrid projects={filteredProjects} />
      </section>
    </div>
  )
}
