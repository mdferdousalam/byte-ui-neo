/**
 * Component installation tracking utilities
 * Maintains .hikmaui/components.json to track installed components and versions
 */

import { readFile, writeFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import { resolve, dirname } from 'path';

export interface ComponentTracking {
  version: string;
  installedAt: string;
  files?: string[];
}

export interface TrackingData {
  components: Record<string, ComponentTracking>;
  updatedAt?: string;
}

const TRACKING_DIR = '.hikmaui';
const TRACKING_FILE = 'components.json';

/**
 * Get the path to the tracking file
 */
function getTrackingPath(): string {
  return resolve(process.cwd(), TRACKING_DIR, TRACKING_FILE);
}

/**
 * Ensure the .hikmaui directory exists
 */
async function ensureTrackingDir(): Promise<void> {
  const trackingDir = resolve(process.cwd(), TRACKING_DIR);
  if (!existsSync(trackingDir)) {
    await mkdir(trackingDir, { recursive: true });
  }
}

/**
 * Read the tracking file
 */
export async function readTracking(): Promise<TrackingData> {
  const trackingPath = getTrackingPath();

  if (!existsSync(trackingPath)) {
    return { components: {} };
  }

  try {
    const content = await readFile(trackingPath, 'utf-8');
    return JSON.parse(content);
  } catch {
    return { components: {} };
  }
}

/**
 * Write the tracking file
 */
export async function writeTracking(data: TrackingData): Promise<void> {
  await ensureTrackingDir();

  const trackingPath = getTrackingPath();
  const updatedData = {
    ...data,
    updatedAt: new Date().toISOString(),
  };

  await writeFile(trackingPath, JSON.stringify(updatedData, null, 2), 'utf-8');
}

/**
 * Update a component's version in the tracking file
 */
export async function updateComponentVersion(
  componentName: string,
  version: string,
  files?: string[]
): Promise<void> {
  const tracking = await readTracking();

  tracking.components[componentName] = {
    version,
    installedAt: new Date().toISOString(),
    files,
  };

  await writeTracking(tracking);
}

/**
 * Get a component's tracking info
 */
export async function getComponentTracking(
  componentName: string
): Promise<ComponentTracking | null> {
  const tracking = await readTracking();
  return tracking.components[componentName] || null;
}

/**
 * Check if a component is installed
 */
export async function isComponentInstalled(
  componentName: string
): Promise<boolean> {
  const tracking = await getComponentTracking(componentName);
  return tracking !== null;
}

/**
 * Remove a component from tracking
 */
export async function removeComponentTracking(
  componentName: string
): Promise<void> {
  const tracking = await readTracking();

  if (tracking.components[componentName]) {
    delete tracking.components[componentName];
    await writeTracking(tracking);
  }
}

/**
 * Get all installed components
 */
export async function getInstalledComponents(): Promise<string[]> {
  const tracking = await readTracking();
  return Object.keys(tracking.components);
}

/**
 * Get component version
 */
export async function getComponentVersion(
  componentName: string
): Promise<string | null> {
  const tracking = await getComponentTracking(componentName);
  return tracking?.version || null;
}
