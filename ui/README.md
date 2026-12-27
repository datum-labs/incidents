# @datum-cloud/incidents-ui

React UI components for Kubernetes Incident Management.

## Installation

```bash
npm install @datum-cloud/incidents-ui
```

## Usage

### Embedded in Another App

```tsx
import { IncidentsProvider, IncidentList, IncidentDetail } from '@datum-cloud/incidents-ui';
import '@datum-cloud/incidents-ui/styles.css';

function App() {
  const [selectedIncident, setSelectedIncident] = useState<string | null>(null);

  return (
    <IncidentsProvider config={{ baseUrl: '/apis/incidents.operations.miloapis.com/v1alpha1' }}>
      {selectedIncident ? (
        <IncidentDetail
          incidentName={selectedIncident}
          onBack={() => setSelectedIncident(null)}
        />
      ) : (
        <IncidentList
          onIncidentClick={(incident) => setSelectedIncident(incident.metadata.name)}
        />
      )}
    </IncidentsProvider>
  );
}
```

### Embedding the stylesheet

- The stylesheet sits in cascade layers, so any host CSS outside a layer overrides these components, including a host's button or border reset.
- Its own page-wide reset also applies to the host's elements, so host styles placed in an earlier layer lose to it.
- It is prebuilt. A class that is not already in the shipped stylesheet does nothing, and that includes most `!` classes.
- The class prefix now ends in a colon instead of a hyphen.
- The dark palette ships. Dialogs and menus attach to the page body, so the `dark` class belongs on `html` or `body`.
- The oldest supported browsers are Safari 16.4, Chrome 111 and Firefox 128.

### Standalone Development

```bash
cd ui
npm install
npm run dev
```

## Components

### Provider

- `IncidentsProvider` - Required wrapper that provides API client and React Query context

### Incident Components

- `IncidentList` - Filterable list of incidents with search
- `IncidentCard` - Summary card for a single incident
- `IncidentDetail` - Full detail view with timeline and tasks
- `IncidentForm` - Create/edit incident form
- `CreateIncidentDialog` - Modal dialog for creating new incidents

### Severity Components

- `SeverityList` - List of configured severity levels
- `SeverityBadge` - Colored badge for a severity level
- `SeveritySelect` - Dropdown selector for severity

### Timeline Components

- `Timeline` - Event timeline for an incident
- `TimelineEntry` - Single event with markdown support
- `TimelineForm` - Add new timeline event

### Task Components

- `TaskList` - List of tasks grouped by status
- `TaskItem` - Single task with status controls
- `TaskForm` - Add new task

## Hooks

For headless/custom UI implementations:

```tsx
import {
  useIncidents,
  useIncident,
  useCreateIncident,
  useSeverities,
  useEventsByIncident,
  useTasksByIncident,
} from '@datum-cloud/incidents-ui';
```

## API Client

For direct API access:

```tsx
import { createApiClient } from '@datum-cloud/incidents-ui';

const client = createApiClient({ baseUrl: '/api/k8s' });
const incidents = await client.listIncidents();
```

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test

# Build library
npm run build:lib
```

## License

Apache-2.0
