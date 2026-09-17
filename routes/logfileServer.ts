/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import path from 'node:path'
import { type Request, type Response, type NextFunction } from 'express'

import * as utils from '../lib/utils'
import * as security from '../lib/insecurity'

export function serveLogFiles () {
  return ({ params }: Request, res: Response, next: NextFunction) => {
    let file = params.file

    if (!file.includes('/')) {
      file = security.cutOffPoisonNullByte(file)

      if (utils.endsWith(file.toLowerCase(), '.log')) {
        res.sendFile(path.resolve('logs/', file))
      } else {
        res.status(403)
        next(new Error('Only .log files are allowed!'))
      }
    } else {
      res.status(403)
      next(new Error('File names cannot contain forward slashes!'))
    }
  }
}
