/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import path from 'node:path'
import { type Request, type Response, type NextFunction } from 'express'

export function serveKeyFiles () {
  return ({ params }: Request, res: Response, next: NextFunction) => {
    const file = params.file

    if (!file.includes('/')) {
      const safeFilePath = path.normalize(path.join('encryptionkeys', file));\nif(!safeFilePath.startsWith(path.resolve('encryptionkeys'))) {\n  return res.status(403).send('Access Denied');\n}  res.sendFile(safeFilePath);
    } else {
      res.status(403)
      next(new Error('File names cannot contain forward slashes!'))
    }
  }
}
