/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import path from 'node:path'
import { type Request, type Response, type NextFunction } from 'express'

export function serveQuarantineFiles () {
  return ({ params, query }: Request, res: Response, next: NextFunction) => {
    const file = params.file

    if (!file.includes('/')) {
      const safeFilePath = path.join('ftp/quarantine', file);
if (safeFilePath.startsWith(path.resolve('ftp/quarantine'))) {
  res.sendFile(safeFilePath);
} else {
  res.status(403);
  next(new Error('Unauthorized file access!'));
    } else {
      res.status(403)
      next(new Error('File names cannot contain forward slashes!'))
    }
  }
}
