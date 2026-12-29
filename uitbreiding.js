// Sportwagens: op straat rijden en staan alleen de sportieve wagens die het spel al heeft. Wat een spel zelf neerzet (politie, rijles) en de
// lijnbussen van de stad blijven zoals ze zijn.
import { verkeer } from 'openworld';

verkeer((kans, wagen) => (wagen.sport ? 1 : 0));
