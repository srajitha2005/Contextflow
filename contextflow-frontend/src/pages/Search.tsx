import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { searchService } from '../services/searchService';
import { Input, Button, Card, EmptyState, Badge, Skeleton } from '../components/ui';
import { Search as SearchIcon, Briefcase } from 'lucide-react';
import { formatDateTime } from '../utils';

export function Search() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [searchType, setSearchType] = useState<'title' | 'status' | 'priority'>('title');
  const [activeSearch, setActiveSearch] = useState('');

  const { data: results, isLoading, isError } = useQuery({
    queryKey: ['search', searchType, activeSearch],
    queryFn: () => {
      if (searchType === 'title') return searchService.searchByTitle(activeSearch);
      if (searchType === 'status') return searchService.searchByStatus(activeSearch);
      if (searchType === 'priority') return searchService.searchByPriority(activeSearch);
      return Promise.resolve([]);
    },
    enabled: activeSearch.length > 0,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setActiveSearch(query.trim());
    }
  };

  const getStatusColor = (status: string) => {
    switch(status?.toUpperCase()) {
      case 'OPEN': return 'warning';
      case 'IN_PROGRESS': return 'default';
      case 'RESOLVED': return 'success';
      case 'CLOSED': return 'secondary';
      default: return 'outline';
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="text-center space-y-4 py-8">
        <h1 className="text-4xl font-bold tracking-tight">Global Search</h1>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Search across all engineering cases by title, status, or priority using the backend search engine.
        </p>
      </div>

      <Card className="p-6">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <SearchIcon className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
            <Input 
              className="pl-10 h-12 text-lg"
              placeholder={`Search cases by ${searchType}...`}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <select 
              className="h-12 rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              value={searchType}
              onChange={(e) => setSearchType(e.target.value as any)}
            >
              <option value="title">Title</option>
              <option value="status">Status</option>
              <option value="priority">Priority</option>
            </select>
            <Button type="submit" size="lg" className="h-12 px-8">
              Search
            </Button>
          </div>
        </form>
      </Card>

      <div className="mt-8">
        {!activeSearch ? (
          <div className="py-12 text-center text-muted-foreground">
            Enter a search term above to begin.
          </div>
        ) : isLoading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-24 w-full" />)}
          </div>
        ) : isError ? (
          <EmptyState icon={SearchIcon} title="Search failed" description="Could not connect to the search service." />
        ) : !results || results.length === 0 ? (
          <EmptyState icon={SearchIcon} title="No results found" description={`No cases found for ${searchType} "${activeSearch}"`} />
        ) : (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold mb-4">Found {results.length} results for "{activeSearch}"</h2>
            {results.map((c: any) => (
              <Card 
                key={c.caseId} 
                className="p-4 hover:border-primary/50 cursor-pointer transition-colors"
                onClick={() => navigate(`/cases/${c.caseId}`)}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground font-mono text-sm">#{c.caseId}</span>
                      <h3 className="font-semibold text-lg hover:text-primary transition-colors">{c.title}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-1">{c.description || 'No description'}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <Badge variant={getStatusColor(c.status) as any}>{c.status}</Badge>
                    <Badge variant="outline">{c.priority}</Badge>
                    <span className="text-xs text-muted-foreground ml-2">{formatDateTime(c.createdAt)}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
