import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';
import { z } from 'zod';

import { 
  createVaccineInputSchema, 
  updateVaccineInputSchema, 
  vaccineQuerySchema 
} from './schema';
import { createVaccine } from './handlers/create_vaccine';
import { getVaccines } from './handlers/get_vaccines';
import { getVaccineById } from './handlers/get_vaccine_by_id';
import { updateVaccine } from './handlers/update_vaccine';
import { deleteVaccine } from './handlers/delete_vaccine';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),
  
  // Create a new vaccine
  createVaccine: publicProcedure
    .input(createVaccineInputSchema)
    .mutation(({ input }) => createVaccine(input)),
  
  // Get all vaccines with optional filtering
  getVaccines: publicProcedure
    .input(vaccineQuerySchema.optional())
    .query(({ input }) => getVaccines(input)),
  
  // Get a single vaccine by ID
  getVaccineById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(({ input }) => getVaccineById(input.id)),
  
  // Update an existing vaccine
  updateVaccine: publicProcedure
    .input(updateVaccineInputSchema)
    .mutation(({ input }) => updateVaccine(input)),
  
  // Delete a vaccine
  deleteVaccine: publicProcedure
    .input(z.object({ id: z.number() }))
    .mutation(({ input }) => deleteVaccine(input.id)),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`TRPC server listening at port: ${port}`);
}

start();