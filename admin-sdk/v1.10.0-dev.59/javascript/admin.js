function stripUndef(o) { const r = {}; for (const k in o) if (o[k] !== undefined) r[k] = o[k]; return r; }

export class Admin {
  constructor(ctx) { this._ctx = ctx; }

  async insertLabelCategoryMatrix() {
    this._ctx.requireTokens();
    const path = `/api/v1/admin/insert_label_category_matrix`;
    const { data } = await this._ctx.client.request(path, 'GET', this._ctx.accessToken, this._ctx.refreshToken);
    return data;
  }

  async generateMidLevelCategoryKeywordAlignment() {
    this._ctx.requireTokens();
    const path = `/api/v1/admin/generate_mid_level_category_keyword_alignment`;
    const { data } = await this._ctx.client.request(path, 'GET', this._ctx.accessToken, this._ctx.refreshToken);
    return data;
  }

  async getCategoryLabels(category) {
    this._ctx.requireTokens();
    const path = `/api/v1/admin/category_labels/${encodeURIComponent(category)}`;
    const { data } = await this._ctx.client.request(path, 'GET', this._ctx.accessToken, this._ctx.refreshToken);
    return data;
  }

  async adminDumpCompanyNlpIndex(companyId) {
    this._ctx.requireTokens();
    const path = `/api/v1/admin/dump_company_nlp_index/${encodeURIComponent(companyId)}`;
    const { data } = await this._ctx.client.request(path, 'GET', this._ctx.accessToken, this._ctx.refreshToken);
    return data;
  }

  async getAllKeywordGroupsAndSubgroups() {
    this._ctx.requireTokens();
    const path = `/api/v1/admin/keyword_group`;
    const { data } = await this._ctx.client.request(path, 'GET', this._ctx.accessToken, this._ctx.refreshToken);
    return data;
  }

  async getKeywordGroupsLabelsByKeywordGroup(keywordGroup, { subgroup } = {}) {
    this._ctx.requireTokens();
    let path = `/api/v1/admin/keyword_group/${encodeURIComponent(keywordGroup)}/`;
    const query = new URLSearchParams();
    if (subgroup !== undefined) (Array.isArray(subgroup) ? subgroup : [subgroup]).forEach(v => query.append('subgroup', v));
    const qs = query.toString();
    if (qs) path += '?' + qs;
    const { data } = await this._ctx.client.request(path, 'GET', this._ctx.accessToken, this._ctx.refreshToken);
    return data;
  }

  async adminBackfillFilePathField() {
    this._ctx.requireTokens();
    const path = `/api/v1/admin/search/backfill_file_path_field`;
    const { data } = await this._ctx.client.request(path, 'POST', this._ctx.accessToken, this._ctx.refreshToken);
    return data;
  }

  async adminBackfillColorFamiliesField() {
    this._ctx.requireTokens();
    const path = `/api/v1/admin/search/backfill_color_families_field`;
    const { data } = await this._ctx.client.request(path, 'POST', this._ctx.accessToken, this._ctx.refreshToken);
    return data;
  }

  async adminGetCompanyCollectionUsage(companyId, { start, end } = {}) {
    this._ctx.requireTokens();
    let path = `/api/v1/admin/companies/${encodeURIComponent(companyId)}/collection_usage`;
    const query = new URLSearchParams();
    if (start !== undefined) (Array.isArray(start) ? start : [start]).forEach(v => query.append('start', v));
    if (end !== undefined) (Array.isArray(end) ? end : [end]).forEach(v => query.append('end', v));
    const qs = query.toString();
    if (qs) path += '?' + qs;
    const { data } = await this._ctx.client.request(path, 'GET', this._ctx.accessToken, this._ctx.refreshToken);
    return data;
  }

  async adminGetCompanyUploadLedger(companyId, { start, end, userId, cursor, limit } = {}) {
    this._ctx.requireTokens();
    let path = `/api/v1/admin/companies/${encodeURIComponent(companyId)}/upload_ledger`;
    const query = new URLSearchParams();
    if (start !== undefined) (Array.isArray(start) ? start : [start]).forEach(v => query.append('start', v));
    if (end !== undefined) (Array.isArray(end) ? end : [end]).forEach(v => query.append('end', v));
    if (userId !== undefined) (Array.isArray(userId) ? userId : [userId]).forEach(v => query.append('user_id', v));
    if (cursor !== undefined) (Array.isArray(cursor) ? cursor : [cursor]).forEach(v => query.append('cursor', v));
    if (limit !== undefined) (Array.isArray(limit) ? limit : [limit]).forEach(v => query.append('limit', v));
    const qs = query.toString();
    if (qs) path += '?' + qs;
    const { data } = await this._ctx.client.request(path, 'GET', this._ctx.accessToken, this._ctx.refreshToken);
    return data;
  }

  async adminSetCompanyCanManageApiClients(companyId, canManageApiClients) {
    this._ctx.requireTokens();
    const path = `/api/v1/admin/companies/${encodeURIComponent(companyId)}/can_manage_api_clients`;
    const body = stripUndef({
      can_manage_api_clients: canManageApiClients,
    });
    const { data } = await this._ctx.client.request(path, 'PATCH', this._ctx.accessToken, this._ctx.refreshToken, body);
    return data;
  }

  async adminClearNlSearchCache() {
    this._ctx.requireTokens();
    const path = `/api/v1/admin/clear_nl_search_cache/`;
    const { data } = await this._ctx.client.request(path, 'DELETE', this._ctx.accessToken, this._ctx.refreshToken);
    return data;
  }

  async adminDeleteCompanyNlpIndexes({ companyIds } = {}) {
    this._ctx.requireTokens();
    let path = `/api/v1/admin/delete_company_nlp_indexes/`;
    const query = new URLSearchParams();
    if (companyIds !== undefined) (Array.isArray(companyIds) ? companyIds : [companyIds]).forEach(v => query.append('company_ids', v));
    const qs = query.toString();
    if (qs) path += '?' + qs;
    const { data } = await this._ctx.client.request(path, 'DELETE', this._ctx.accessToken, this._ctx.refreshToken);
    return data;
  }

  async adminDeleteUserProjects({ userIds } = {}) {
    this._ctx.requireTokens();
    let path = `/api/v1/admin/delete_user_projects/`;
    const query = new URLSearchParams();
    if (userIds !== undefined) (Array.isArray(userIds) ? userIds : [userIds]).forEach(v => query.append('user_ids', v));
    const qs = query.toString();
    if (qs) path += '?' + qs;
    const { data } = await this._ctx.client.request(path, 'DELETE', this._ctx.accessToken, this._ctx.refreshToken);
    return data;
  }

  async adminDeleteUser({ userIds } = {}) {
    this._ctx.requireTokens();
    let path = `/api/v1/admin/delete_user/`;
    const query = new URLSearchParams();
    if (userIds !== undefined) (Array.isArray(userIds) ? userIds : [userIds]).forEach(v => query.append('user_ids', v));
    const qs = query.toString();
    if (qs) path += '?' + qs;
    const { data } = await this._ctx.client.request(path, 'DELETE', this._ctx.accessToken, this._ctx.refreshToken);
    return data;
  }
}
