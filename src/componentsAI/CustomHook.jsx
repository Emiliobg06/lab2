import { Loading } from './loading';
import { useFetch } from '../hooksAI/useFetch';
import { Card } from './Card';

// This component uses our custom hook to hit the ESPN summary endpoint for
// a single event.  It then pulls out only the pieces of information the
// user requested: the two competing teams (with logo images), the venue
// name and the attendance.
export const CustomHook = () => {
  const {
    data,
    isLoading,
    hasError,
  } = useFetch(
    'https://site.web.api.espn.com/apis/site/v2/sports/soccer/mex.1/summary?region=us&lang=en&contentorigin=espn&event=724450'
  );

  if (isLoading) return <Loading />;
  if (hasError) return <p>Error loading event.</p>;

  const venue = data?.gameInfo?.venue?.fullName;
  const attendance = data?.gameInfo?.attendance;
  const competitors =
    data?.header?.competitions?.[0]?.competitors || [];

  return (
    <>
      <h1>ESPN Match Details</h1>
      <div className="teams" style={{ display: 'flex', gap: '2rem' }}>
        {competitors.map((comp) => (
          <Card key={comp.id} team={comp.team} />
        ))}
      </div>
      <p>
        <strong>Venue:</strong> {venue || 'N/A'}
      </p>
      <p>
        <strong>Attendance:</strong> {attendance != null ? attendance : 'N/A'}
      </p>
    </>
  );
}