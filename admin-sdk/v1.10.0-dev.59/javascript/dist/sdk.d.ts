// Auto-generated — do not edit. TypeScript declarations for the MediaViz SDK.
export interface TokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  refresh_token: string;
}

export interface AuthorizationUrlResult {
  url: string;
  state: string;
  code_verifier: string;
}

export interface MediaVizConfig {
  clientId?: string;
  clientSecret?: string;
  baseUrl?: string;
  redirectUri?: string;
  hosts?: Record<string, string>;
  accessToken?: string;
  refreshToken?: string;
  onTokenRefresh?: (tokens: TokenResponse) => void;
}

export class OAuthClient {
  constructor(config: { baseUrl?: string; clientId?: string; clientSecret?: string; redirectUri?: string });
}

export class OAuthError extends Error {
  code: string;
}

export const OAuthErrorCode: { [key: string]: string };

export class ApiError extends Error {
  status: number;
  requestId: string | null;
  body: any;
  constructor(message: string, status: number, requestId: string | null, body: any);
}

export class ValidationError extends ApiError {
  fieldErrors: Array<{ loc: (string | number)[]; msg: string; type: string }>;
  constructor(body: any, status: number, requestId: string | null);
}

export class NotFoundError extends ApiError {
  constructor(body: any, status: number, requestId: string | null);
}

export class RateLimitError extends ApiError {
  retryAfter: number | null;
  constructor(body: any, status: number, requestId: string | null, headers: Headers);
}

export class ServerError extends ApiError {
  constructor(body: any, status: number, requestId: string | null);
}

export function handleResponse(response: Response): Promise<any>;

export type WebhookAck = 'handled' | 'duplicate' | 'bad_signature';

export interface WebhookDeliveryEvent {
  event_id: string;
  event_type: string;
  schema_version?: string;
  subscription_id: string;
  project_table_name: string;
  photo_id: number;
  target: string;
  completed_at?: string;
  result_location?: string;
  [key: string]: any;
}

export interface WebhookStoreLike {
  markSeen(eventId: string, ttlS: number): boolean;
  unmarkSeen(eventId: string): void;
  saveSecret(subscriptionId: string, secret: string): void;
  rotateSecret(subscriptionId: string, newSecret: string, windowS: number): void;
  getSecrets(subscriptionId: string): [string | null, string | null];
  getCursor(subscriptionId: string): string | null;
  setCursor(subscriptionId: string, cursor: string): void;
}

export class InMemoryWebhookStore implements WebhookStoreLike {
  markSeen(eventId: string, ttlS: number): boolean;
  unmarkSeen(eventId: string): void;
  saveSecret(subscriptionId: string, secret: string): void;
  rotateSecret(subscriptionId: string, newSecret: string, windowS: number): void;
  getSecrets(subscriptionId: string): [string | null, string | null];
  getCursor(subscriptionId: string): string | null;
  setCursor(subscriptionId: string, cursor: string): void;
}

export class WebhookConsumer {
  constructor(ctx: any, subscriptionApi: any, options?: {
    store?: WebhookStoreLike;
    onEvent?: (event: WebhookDeliveryEvent) => void | Promise<void>;
    skewToleranceS?: number;
    rotationWindowS?: number;
    dedupeTtlS?: number;
    pageLimit?: number;
  });
  store: WebhookStoreLike;
  skewToleranceS: number;
  rotationWindowS: number;
  dedupeTtlS: number;
  pageLimit: number;
  onEvent(fn: (event: WebhookDeliveryEvent) => void | Promise<void>): (event: WebhookDeliveryEvent) => void | Promise<void>;
  useStore(store: WebhookStoreLike): void;
  classifyMessage(body: any): 'verification' | 'delivery' | 'unknown';
  handleChallenge(body: any): { challenge: string };
  handleDelivery(headers: any, rawBody: string | Uint8Array | ArrayBuffer): Promise<WebhookAck>;
  handleRequest(headers: any, rawBody: string | Uint8Array | ArrayBuffer): Promise<{ status: number; body: any }>;
  register(projectTableName: string, callbackUrl: string, targets: string[]): Promise<any>;
  confirm(subscriptionId: string): Promise<any>;
  rotateSecret(subscriptionId: string): Promise<string>;
  updateCallback(subscriptionId: string, callbackUrl: string): Promise<any>;
  disable(subscriptionId: string): Promise<any>;
  listSubscriptions(): Promise<any>;
  pullEvents(subscriptionId: string, options?: { since?: string; limit?: number }): Promise<any>;
  reconcile(subscriptionId: string, projectTableName: string): Promise<{ pulled: number; dispatched: number }>;
  fetchResult(event: WebhookDeliveryEvent): Promise<{ photo: any; selected: Record<string, any> | null }>;
  saveSecret(subscriptionId: string, secret: string): void;
}

export function signWebhookPayload(secret: string, timestamp: string, rawBody: string | Uint8Array | ArrayBuffer): Promise<string>;
export function verifyWebhookSignature(secretCurrent: string | null, secretPrevious: string | null, headers: any, rawBody: string | Uint8Array | ArrayBuffer, options?: { skewToleranceS?: number; now?: number }): Promise<boolean>;
export function selectResultColumns(photo: any, target: string): Record<string, any> | null;
export const WEBHOOK_MODEL_COLUMNS: Record<string, string[]>;
export const WEBHOOK_OUTCOME_MODELS: Record<string, string[]>;

// ── response schemas ──
export interface AlbumDisplay {
  name?: string;
  description?: string;
  id: number;
  project_table_name: string;
}

export interface AnalysisStatusResponse {
  project_table_name: string;
  model_or_process: string;
  status: string;
  last_updated_at: string;
}

export interface CollectionModels {
  blur_model?: boolean;
  colors_model?: boolean;
  face_recognition_model?: boolean;
  image_classification_model?: boolean;
  image_describe_model?: boolean;
  ocr_model?: boolean;
  similarity_model?: boolean;
  personhood_model?: boolean;
  evidence_model?: boolean;
  similarity_level?: string;
}

export interface CollectionUsageResponse {
  company_id: number;
  start: string;
  end: string;
  collections: CollectionUsageRow[];
  totals: CollectionUsageTotals;
}

export interface CollectionUsageRow {
  collection_id: string;
  collection_name?: string;
  collection_active?: boolean;
  date_deleted?: string;
  date_created?: string;
  date_photos_uploaded?: string;
  date_last_uploaded?: string;
  owner_user_id?: number;
  owner_name?: string;
  models?: CollectionModels;
  uploaded_count?: number;
  processing_attempted_count?: number;
  processing_failed_count?: number;
  processing_completed_count?: number;
  files_failed_count?: number;
  deleted_count?: number;
  period_files_failed_count?: number;
  lifetime_uploaded_count?: number;
  lifetime_photos_removed_count?: number;
  processing_status?: string;
  period_processing_status?: string;
  data_source: string;
  completeness: string;
  definition_version: string;
  data_gaps?: InvoicingDataGap[];
}

export interface CollectionUsageTotals {
  uploaded_count?: number;
  deleted_count?: number;
  period_files_failed_count?: number;
  processing_attempted_count?: number;
  processing_failed_count?: number;
  processing_completed_count?: number;
  data_gaps?: InvoicingDataGap[];
}

export interface CompanyCreationTokenDisplay {
  id: number;
  token: string;
  email: string;
  created_at: string;
  expires_at: string;
}

export interface CompanyDisplay {
  name: string;
  id: number;
  owner_id: number;
  users?: any;
  active: boolean;
  payment_plan_type: string;
}

export interface CompanyKeywordListOverview {
  id: number;
  name: string;
  active_keywords: number;
  excluded_keywords: number;
  project_ids?: any;
}

export interface CompanyOverview {
  company_id: number;
  company_name: string;
  company_owner?: string;
  company_email?: string;
  company_create_date?: string;
  last_activity?: string;
  number_of_users: number;
  number_of_collections: number;
  number_of_photos: number;
  number_of_keywords: number;
  active_keyword_list?: number;
  can_manage_api_clients?: boolean;
  number_of_deleted_collections?: number;
  total_photos_uploaded?: number;
}

export interface CredentialSelfServiceEnablementDisplay {
  company_id: number;
  can_manage_api_clients: boolean;
}

export interface CreditBalanceOutput {
  sufficient_credits: boolean;
  current_credit_balance: number;
  credit_cost: number;
  required_credits: number;
}

export interface CuratedAlbumDisplay {
  id: number;
  project_table_name: string;
  name: string;
  description?: string;
  confidence_value?: number;
}

export interface EventPage {
  events: any;
  next_cursor?: string;
}

export interface HealthCheck {
  status?: string;
  timestamp?: string;
  checks?: Record<string, any>;
}

export interface InvoicingDataGap {
  field: string;
  reason: string;
}

export interface KeywordListDisplayWithList {
  id: number;
  user_id: number;
  company_id: number;
  name: string;
  date_created: string;
  date_last_updated: string;
  is_inclusion?: boolean;
  gsheet_view_link?: string;
  gsheet_csv_link?: string;
  gsheet_xlsx_link?: string;
  list_keywords_included_or_excluded?: any;
}

export interface KeywordListDisplayWithProjects {
  id: number;
  user_id: number;
  company_id: number;
  name: string;
  date_created: string;
  date_last_updated: string;
  is_inclusion?: boolean;
  list_projects_associated?: any;
}

export interface OrganizationCredentialCreated {
  client_id: string;
  client_secret: string;
  credential_name: string;
  created_at: string;
}

export interface OrganizationCredentialRevoked {
  client_id: string;
  revoked_at: string;
}

export interface PhotoDisplay {
  photo_s3_link: string;
  client_side_id?: string;
  moment_id?: number;
  file_path?: string;
  image_metadata?: Record<string, any>;
  tags?: any;
  title?: string;
  description?: string;
  format?: string;
  size?: string;
  source_resolution_x?: number;
  source_resolution_y?: number;
  date_taken?: string;
  date_modified?: string;
  date_guessed?: string;
  date_uploaded?: string;
  latitude?: number;
  longitude?: number;
  country_code?: string;
  country?: string;
  state?: string;
  city?: string;
  average_hash?: string;
  perceptual_hash?: string;
  difference_hash?: string;
  wavelet_hash_haar?: string;
  color_hash?: string;
  reference_1_average_distance?: number;
  reference_2_average_distance?: number;
  reference_3_average_distance?: number;
  main_color_palette?: any;
  color_averages?: any;
  labels_from_classifications_model?: Record<string, any>;
  ocr_output?: Record<string, any>;
  bounding_boxes_from_faces_model?: any;
  number_of_faces?: number;
  blur_value?: number;
  feature_extraction_output?: any;
  similar_photo_ids_high?: any;
  similar_photo_ids_medium?: any;
  similar_photo_ids_low?: any;
  evidence_score?: number;
  face_score?: number;
  content_score?: number;
  aesthetic_score?: number;
  similarity_set_ranking?: number;
  topic?: string;
  rank?: number;
  hue_values?: any;
  light_values?: any;
  saturation_values?: any;
  aesthetic_appeal?: number;
  lighting?: number;
  subject_significance?: number;
  emotional_intensity?: number;
  positive_emotion?: number;
  universal_relatability?: number;
  memorability?: number;
  composition?: number;
  judgment_overall_score?: number;
  user_id: number;
  company_id: number;
  id: number;
  project_table_name: string;
}

export interface PhotoFace {
  smile_value?: boolean;
  smile_confidence?: number;
  eyeglasses_value?: boolean;
  eyeglasses_confidence?: number;
  sunglasses_value?: boolean;
  sunglasses_confidence?: number;
  eyes_open_value?: boolean;
  eyes_open_confidence?: number;
  emotion_happy_confidence?: number;
  emotion_sad_confidence?: number;
  landmark_eyeleft_x?: number;
  landmark_eyeleft_y?: number;
  landmark_eyeright_x?: number;
  landmark_eyeright_y?: number;
  landmark_mouthleft_x?: number;
  landmark_mouthleft_y?: number;
  landmark_mouthright_x?: number;
  landmark_mouthright_y?: number;
  landmark_nose_x?: number;
  landmark_nose_y?: number;
  pose_roll?: number;
  pose_yaw?: number;
  pose_pitch?: number;
  quality_brightness?: number;
  quality_sharpness?: number;
  face_occluded_value?: boolean;
  eye_direction_yaw?: number;
  eye_direction_pitch?: number;
  eye_direction_confidence?: number;
}

export interface PhotoPersonLight {
  id: number;
  person_id: string;
  bounding_box: Record<string, any>;
  confidence: number;
  person_name: string;
}

export interface PhotoPersonWithCount {
  id: number;
  person_id: string;
  bounding_box: Record<string, any>;
  confidence: number;
  person_name: string;
  number_of_photos: number;
}

export interface PhotoPersonWithS3Link {
  id: number;
  person_id: string;
  bounding_box: Record<string, any>;
  confidence: number;
  person_name: string;
  photo_s3_link: string;
  number_of_photos: number;
}

export interface ProjectRunAdminDisplay {
  name: string;
  private?: boolean;
  type: number;
  description?: string;
  directory?: string;
  photo_upload_vector?: number;
  thumbnail?: string;
  run_name?: string;
  id: string;
  user_id: number;
  company_id: number;
  active: boolean;
  project_table_name: string;
  date_created: string;
  number_of_photos?: number;
  date_photos_uploaded?: string;
  date_deleted?: string;
  top_tier?: number;
  tier_2?: number;
  total_photos_uploaded?: number;
  gsheet_view_link?: string;
  gsheet_csv_link?: string;
  gsheet_xlsx_link?: string;
  insights_view_link?: string;
  similarity_level?: string;
  blur_model?: boolean;
  colors_model?: boolean;
  face_recognition_model?: boolean;
  image_classification_model?: boolean;
  image_comparison_model?: boolean;
  image_describe_model?: boolean;
  ocr_model?: boolean;
  judgment_model?: boolean;
  similarity_model?: boolean;
  personhood_model?: boolean;
  evidence_model?: boolean;
  insights_model?: boolean;
  normalize?: boolean;
  is_continuous_upload?: boolean;
  files_attempted_count: number;
  failed_files_count: number;
  has_run_history?: boolean;
}

export interface ProjectRunDisplay {
  name: string;
  private?: boolean;
  type: number;
  description?: string;
  directory?: string;
  photo_upload_vector?: number;
  thumbnail?: string;
  run_name?: string;
  id: string;
  user_id: number;
  company_id: number;
  active: boolean;
  project_table_name: string;
  date_created: string;
  number_of_photos?: number;
  date_photos_uploaded?: string;
  date_deleted?: string;
  top_tier?: number;
  tier_2?: number;
  total_photos_uploaded?: number;
  gsheet_view_link?: string;
  gsheet_csv_link?: string;
  gsheet_xlsx_link?: string;
  insights_view_link?: string;
  similarity_level?: string;
  blur_model?: boolean;
  colors_model?: boolean;
  face_recognition_model?: boolean;
  image_classification_model?: boolean;
  image_comparison_model?: boolean;
  image_describe_model?: boolean;
  ocr_model?: boolean;
  judgment_model?: boolean;
  similarity_model?: boolean;
  personhood_model?: boolean;
  evidence_model?: boolean;
  insights_model?: boolean;
  normalize?: boolean;
  is_continuous_upload?: boolean;
}

export interface SearchDisplay {
  id: number;
  project_table_name: string;
  search_name: string;
  and_params?: any;
  and_string_params?: any;
  or_params?: any;
  or_string_params?: any;
  not_params?: any;
  not_string_params?: any;
  date_min?: string;
  date_max?: string;
  date_null_and?: boolean;
  date_null_or?: boolean;
  date_order?: string;
  custom_album_id?: number;
  best_of_similar_sets_only?: boolean;
  themed_album_id?: number;
  curated_album_id?: number;
}

export interface SubscriptionActivated {
  subscription_id: string;
  status: string;
  signing_secret: string;
}

export interface SubscriptionDisplay {
  id: string;
  project_table_name: string;
  callback_url?: string;
  targets: any;
  status: string;
  consecutive_failures: number;
  last_delivery_at?: string;
  last_status_code?: number;
  created_at: string;
}

export interface ThemedAlbumDisplay {
  id: number;
  project_table_name: string;
  name: string;
  description?: string;
  confidence_value?: number;
}

export interface UploadLedgerResponse {
  company_id: number;
  start: string;
  end: string;
  user_id?: number;
  limit: number;
  totals?: UploadLedgerTotals;
  rows: UploadLedgerRow[];
  next_cursor?: string;
}

export interface UploadLedgerRow {
  photo_id?: number;
  collection_id: string;
  collection_name?: string;
  user_id?: number;
  user_name?: string;
  company_id: number;
  uploaded_at?: string;
  upload_date?: string;
  upload_status: string;
  processing_outcome?: string;
  data_source: string;
  completeness: string;
  definition_version: string;
  data_gaps?: InvoicingDataGap[];
}

export interface UploadLedgerTotals {
  uploaded_count?: number;
  present_count?: number;
  deleted_count?: number;
  collection_deleted_count?: number;
  processing_completed_count?: number;
  processing_in_progress_count?: number;
  data_gaps?: InvoicingDataGap[];
}

export interface UserDisplay {
  id: number;
  company_id: number;
  name: string;
  email: string;
  account_type: number;
  location?: string;
  phone_number?: string;
  birthday?: string;
  profile_picture?: string;
}

export interface UserDisplayForAdmin {
  name: string;
  company_name: string;
  id: number;
  company_id: number;
  email: string;
  last_active_at?: string;
  account_type: number;
  total_photos_uploaded: number;
}

export interface UserDisplayWithCompanyPermissions {
  id: number;
  company_id: number;
  name: string;
  email: string;
  account_type: number;
  location?: string;
  phone_number?: string;
  birthday?: string;
  profile_picture?: string;
  can_manage_api_clients?: boolean;
}

export interface UserDisplayWithLastActive {
  id: number;
  company_id: number;
  name: string;
  email: string;
  account_type: number;
  location?: string;
  phone_number?: string;
  birthday?: string;
  profile_picture?: string;
  last_active_at?: string;
}

export class AiModelCredits {
  getModelCreditRelationship(modelName: string): Promise<Record<string, any>>;
  upsertModelCreditRelationship(options?: { modelName?: string | string[], newCreditValue?: number | number[] }): Promise<Record<string, any>>;
}

export class Admin {
  insertLabelCategoryMatrix(): Promise<any>;
  generateMidLevelCategoryKeywordAlignment(): Promise<any>;
  getCategoryLabels(category: string): Promise<Record<string, any>>;
  adminDumpCompanyNlpIndex(companyId: number): Promise<Record<string, any>>;
  getAllKeywordGroupsAndSubgroups(): Promise<Record<string, any>>;
  getKeywordGroupsLabelsByKeywordGroup(keywordGroup: string, options?: { subgroup?: string | string[] }): Promise<Record<string, any>>;
  adminBackfillFilePathField(): Promise<Record<string, any>>;
  adminBackfillColorFamiliesField(): Promise<Record<string, any>>;
  adminGetCompanyCollectionUsage(companyId: number, options?: { start?: string | string[], end?: string | string[] }): Promise<CollectionUsageResponse>;
  adminGetCompanyUploadLedger(companyId: number, options?: { start?: string | string[], end?: string | string[], userId?: number | number[], cursor?: string | string[], limit?: number | number[] }): Promise<UploadLedgerResponse>;
  adminSetCompanyCanManageApiClients(companyId: number, canManageApiClients: boolean): Promise<CredentialSelfServiceEnablementDisplay>;
  adminClearNlSearchCache(): Promise<Record<string, any>>;
  adminDeleteCompanyNlpIndexes(options?: { companyIds?: any }): Promise<Record<string, any>>;
  adminDeleteUserProjects(options?: { userIds?: any }): Promise<Record<string, any>>;
  adminDeleteUser(options?: { userIds?: any }): Promise<Record<string, any>>;
}

export class Company {
  adminGetCompanies(): Promise<CompanyOverview[]>;
  getAllCompanies(): Promise<CompanyDisplay[]>;
  getCompanyById(companyId: number): Promise<CompanyDisplay>;
  confirmCompanyCreditBalance(companyId: number, options?: { photoCount?: number | number[], modelsList?: any }): Promise<CreditBalanceOutput>;
  adminListActiveCompanyTokens(): Promise<CompanyCreationTokenDisplay[]>;
  adminCreateCompanyToken(options?: { email?: string | string[] }): Promise<CompanyCreationTokenDisplay>;
  adminRevokeCompanyToken(tokenId: number): Promise<Record<string, any>>;
}

export class CuratedAlbums {
  createCuratedAlbum(projectTableName: string, name: string, description?: string, confidenceValue?: number): Promise<CuratedAlbumDisplay>;
  getAllProjectCuratedAlbums(projectTableName: string): Promise<CuratedAlbumDisplay[]>;
  getCuratedAlbumPhotos(albumId: number, options?: { ascOrDesc?: string | string[], lastId?: number | number[], limit?: number | number[], confidenceValue?: number | number[] }): Promise<any[]>;
  getCuratedAlbumPhotosRanked(albumId: number, options?: { ascOrDesc?: string | string[], lastId?: number | number[], limit?: number | number[], confidenceValue?: number | number[] }): Promise<Record<string, any>>;
  getCuratedAlbumById(albumId: number): Promise<CuratedAlbumDisplay>;
  updateCuratedAlbum(albumId: number, body?: { name?: string, description?: string, confidenceValue?: number }): Promise<CuratedAlbumDisplay>;
  deleteCuratedAlbum(albumId: number): Promise<Record<string, any>>;
  convertCuratedAlbumToCustom(albumId: number): Promise<CuratedAlbumDisplay>;
}

export class CustomAlbums {
  getCustomAlbumDetailById(customAlbumId: number): Promise<AlbumDisplay>;
  getAllProjectCustomAlbums(projectTableName: string): Promise<AlbumDisplay[]>;
  getCustomAlbumPhotosById(customAlbumId: number, options?: { ascOrDesc?: string | string[], lastId?: number | number[], limit?: number | number[] }): Promise<any>;
  getRankedCustomAlbumById(customAlbumId: number, options?: { ascOrDesc?: string | string[], lastId?: number | number[], limit?: number | number[] }): Promise<Record<string, any>>;
  createProjectCustomAlbum(projectTableName: string, body?: { name?: string, description?: string, photoIdInclusionList?: any, photoIdRemovalList?: any }): Promise<AlbumDisplay>;
  updateCustomAlbum(albumId: number, body?: { name?: string, description?: string, photoIdInclusionList?: any, photoIdRemovalList?: any }): Promise<AlbumDisplay>;
  deleteCustomAlbum(albumId: number): Promise<Record<string, any>>;
}

export class EmailTokens {
  requestEmailVerification(options?: { email?: string | string[] }): Promise<Record<string, any>>;
  verifyEmail(token: string): Promise<Record<string, any>>;
  requestPasswordReset(options?: { email?: string | string[] }): Promise<Record<string, any>>;
  validateToken(token: string): Promise<Record<string, any>>;
  resetPassword(token: string, newPassword: string): Promise<Record<string, any>>;
  deleteUserEmailTokens(userId: number): Promise<Record<string, any>>;
}

export class Health {
  healthCheck(): Promise<HealthCheck>;
  livenessCheck(): Promise<HealthCheck>;
  readinessCheck(): Promise<HealthCheck>;
}

export class Keywords {
  createKeywordFilteringList(name: string, projectList?: any): Promise<KeywordListDisplayWithProjects>;
  adminCreateKeywordFilteringList(name: string, companyId: number, projectList?: any): Promise<KeywordListDisplayWithProjects>;
  getUserKeywordFilteringLists(): Promise<KeywordListDisplayWithProjects[]>;
  getCompanyKeywordLists(companyId: number): Promise<CompanyKeywordListOverview[]>;
  getKeywordFilteringListAndProjectsById(keywordListId: number): Promise<KeywordListDisplayWithProjects>;
  getKeywordFilteringListById(keywordListId: number): Promise<KeywordListDisplayWithList>;
  getExistingKeywordFilteringListByProject(projectTableName: string): Promise<Record<string, any>>;
  getDefaultKeywordFilteringListByProject(projectTableName: string): Promise<Record<string, any>>;
  updateKeywordFilteringListLabels(keywordListId: number, listKeywordsToInclude: any, listKeywordsToExclude: any): Promise<KeywordListDisplayWithList>;
  updateKeywordFilteringListDetails(keywordListId: number, body?: { name?: string, projectList?: any }): Promise<KeywordListDisplayWithProjects>;
  addProjectsToKeywordFilteringList(keywordListId: number, options?: { projectIds?: any }): Promise<Record<string, any>>;
  adminAddProjectsToKeywordFilteringList(keywordListId: number, options?: { projectIds?: any }): Promise<Record<string, any>>;
  addCompanyToKeywordFilteringList(keywordListId: number, options?: { companyId?: number | number[] }): Promise<Record<string, any>>;
  adminAddCompanyToKeywordFilteringList(keywordListId: number, options?: { companyId?: number | number[] }): Promise<Record<string, any>>;
  requestKeywordListExport(keywordListId: number): Promise<Record<string, any>>;
  requestKeywordListExportStatus(keywordListId: number): Promise<AnalysisStatusResponse>;
  getKeywordsAndIds(): Promise<Record<string, any>>;
  removeProjectsFromKeywordFilteringList(keywordListId: number, options?: { projectIds?: any }): Promise<Record<string, any>>;
  adminRemoveProjectsFromKeywordFilteringList(keywordListId: number, options?: { projectIds?: any }): Promise<Record<string, any>>;
  removeCompanyFromKeywordFilteringList(keywordListId: number, options?: { companyId?: number | number[] }): Promise<Record<string, any>>;
  adminRemoveCompanyFromKeywordFilteringList(keywordListId: number, options?: { companyId?: number | number[] }): Promise<Record<string, any>>;
  adminDeleteKeywordFilteringListById(keywordListId: number): Promise<Record<string, any>>;
  deleteKeywordFilteringListById(keywordListId: number): Promise<Record<string, any>>;
}

export class OauthAuthorization {
  authorize(options?: { responseType?: string | string[], clientId?: string | string[], redirectUri?: string | string[], state?: string | string[], codeChallenge?: string | string[], codeChallengeMethod?: string | string[] }): Promise<any>;
  getConsent(sessionId: string): Promise<any>;
  postApproveConsent(sessionId: string, body: { restartUrl: string }): Promise<any>;
  postDenyConsent(sessionId: string, body: { restartUrl: string }): Promise<any>;
  getSwitchUser(sessionId: string, options?: { restartUrl?: string | string[] }): Promise<any>;
}

export class OauthClients {
  createClient(clientName: string, clientType: string, grantTypes: any, isFirstParty: boolean, redirectUris?: any, companyId?: number): Promise<Record<string, any>>;
  createApiCredential(credentialName: string): Promise<OrganizationCredentialCreated>;
  getCompanyApiCredentials(): Promise<any>;
  revokeApiCredential(clientId: string): Promise<OrganizationCredentialRevoked>;
}

export class OauthToken {
  token(body: { grantType: string, code: string, redirectUri: string, clientId: string, codeVerifier: string, refreshToken: string, clientSecret: string }): Promise<Record<string, any>>;
  adminRevokeUserTokens(userId: number): Promise<Record<string, any>>;
  revoke(body: { token: string, tokenTypeHint: string, clientId: string }): Promise<Record<string, any>>;
}

export class OauthLogin {
  getLogin(options?: { next?: string | string[] }): Promise<any>;
  postLogin(body: { email: string, password: string, next: string }): Promise<any>;
}

export class Person {
  updatePerson(projectTableName: string, personId: string, options?: { personName?: string | string[] }): Promise<any>;
  removePersonName(projectTableName: string, personId: string): Promise<PhotoPersonLight>;
  combinePersons(projectTableName: string, destinationPersonId: string, oldPersonId: string): Promise<PhotoPersonLight>;
  splitPersons(projectTableName: string, id: number, options?: { newName?: string | string[], destinationPersonId?: string | string[] }): Promise<PhotoPersonLight>;
  getAllPersonsFromProject(projectTableName: string): Promise<PhotoPersonWithS3Link[]>;
  getAllPersonNamesFromProject(projectTableName: string): Promise<any>;
  getPhotoIdsByPersons(projectTableName: string, options?: { personId?: string[] | string[][] }): Promise<any[]>;
  getAllPersonsFromPhoto(projectTableName: string, photoId: number): Promise<PhotoPersonWithCount[]>;
  removePerson(projectTableName: string, personId: string): Promise<Record<string, any>>;
}

export class Photoupload {
  uploadPhotoToMediaviz(fileContent: string, filePath: string, mimetype: string, companyId: string, userId: string, projectTableName: string, blur: boolean | string, colors: boolean | string, faceRecognition: boolean | string, imageClassification: boolean | string, imageComparison: boolean | string, imageDescribe: boolean | string, ocr: boolean | string, judgment: boolean | string, options?: { clientSideId?: string, format?: string, size?: string, sourceResolutionX?: number | string, sourceResolutionY?: number | string, dateTaken?: string, latitude?: number | string, longitude?: number | string }): Promise<any>;
  uploadPhoto(companyId: string, userId: string, projectTableName: string, photo: Record<string, any>): Promise<any>;
}

export class Photos {
  getPhotoFromProject(tableName: string, photoId: number, options?: { keywordListId?: number | number[] }): Promise<PhotoDisplay>;
  getPhotoFaceDetailsFromProject(tableName: string, photoId: number): Promise<PhotoFace[]>;
  getProjectPhotoIdsByTableName(tableName: string, options?: { ascOrDesc?: string | string[], lastId?: number | number[], limit?: number | number[], includeAll?: boolean | boolean[], startDate?: string | string[], endDate?: string | string[], noDateTaken?: boolean | boolean[] }): Promise<any>;
  getRankedProjectPhotoIdsByTableName(tableName: string, options?: { ascOrDesc?: string | string[], lastId?: number | number[], limit?: number | number[], startDate?: string | string[], endDate?: string | string[], noDateTaken?: boolean | boolean[] }): Promise<Record<string, any>>;
  getProjectMonthYearsWithPhotos(tableName: string): Promise<any>;
  updatePhotoInProject(tableName: string, photoId: number, body?: { filePath?: string, title?: string, description?: string, tags?: any }): Promise<PhotoDisplay>;
  updatePhotoRanking(tableName: string, photoId: number, newCategory: string): Promise<Record<string, any>>;
  deletePhotoFromProject(tableName: string, options?: { photoIds?: any }): Promise<Record<string, any>>;
}

export class Projects {
  createProjectAndRun(name: string, type: number, private_?: boolean, description?: string, directory?: string, photoUploadVector?: number, thumbnail?: string, runName?: string, options?: { outcomes?: any, models?: any }): Promise<ProjectRunDisplay>;
  markProjectUploadComplete(projectTableName: string, options?: { skippedFileCount?: number | number[] }): Promise<any>;
  incrementContinuousProjectFailedFiles(projectTableName: string, body: { count: any }): Promise<Record<string, any>>;
  checkProjectStatus(projectTableName: string): Promise<any>;
  getProjectPrelimModelRequestTemplate(projectTableName: string): Promise<Record<string, any>>;
  getUserProjects(): Promise<ProjectRunDisplay[]>;
  getAdminProjects(): Promise<ProjectRunDisplay[]>;
  getAllUserProjectsAdmin(userId: number): Promise<ProjectRunAdminDisplay[]>;
  getProjectById(projectId: string): Promise<ProjectRunDisplay>;
  getProjectByDirectory(directory: string): Promise<ProjectRunDisplay>;
  updateProject(projectId: string, body?: { private?: boolean, type?: number, description?: string, directory?: string, name?: string, thumbnail?: string }): Promise<ProjectRunDisplay>;
  updateProjectPhotoCount(tableName: string, options?: { filesFailedCount?: number | number[] }): Promise<Record<string, any>>;
  updateProjectCreateUploadReport(tableName: string, options?: { filesFailedCount?: number | number[] }): Promise<any>;
  requestProjectSimilarityQueue(projectTableName: string, level: string): Promise<Record<string, any>>;
  requestProjectEvidenceQueue(projectTableName: string): Promise<Record<string, any>>;
  requestProjectPersonhoodQueue(projectTableName: string): Promise<Record<string, any>>;
  requestInsightsQueue(analysisLevel: string, identifier: string): Promise<Record<string, any>>;
  requestProjectExport(projectTableName: string): Promise<Record<string, any>>;
  requestProjectAdminExport(projectTableName: string): Promise<Record<string, any>>;
  getProjectProcessStatus(projectTableName: string, modelName: string): Promise<AnalysisStatusResponse>;
  addProjectEvent(projectTableName: string, event: string, detail?: string): Promise<Record<string, any>>;
  deleteProject(projectId: string): Promise<Record<string, any>>;
}

export class Search {
  searchProjectPhotos(projectTableName: string, options?: { andParams?: any, andStringParams?: any, orParams?: any, orStringParams?: any, notParams?: any, notStringParams?: any, dateMin?: string | string[], dateMax?: string | string[], dateNullAnd?: boolean | boolean[], dateNullOr?: boolean | boolean[], dateOrder?: string | string[], customAlbumId?: number | number[], bestOfSimilarSetsOnly?: boolean | boolean[], themedAlbumId?: number | number[], curatedAlbumId?: any, splitByTier?: boolean | boolean[] }): Promise<Record<string, any>>;
  searchProjectPhotosParametrized(projectTableName: string, options?: { andSearchText?: any, orSearchText?: any, notSearchText?: any, city?: any, country?: any, state?: any, albums?: any, dateMin?: string | string[], dateMax?: string | string[], dateNullAnd?: boolean | boolean[], dateNullOr?: boolean | boolean[], ascOrDesc?: string | string[], bestOfSimilarSetsOnly?: boolean | boolean[], splitByTier?: boolean | boolean[], lastId?: number | number[], limit?: number | number[] }): Promise<Record<string, any>>;
  recallProjectPhotos(projectTableName: string, options?: { ascOrDesc?: string | string[], bestOfSimilarSetsOnly?: boolean | boolean[], lastId?: number | number[], limit?: number | number[] }): Promise<Record<string, any>[]>;
  searchProjectPhotosNaturalLanguage(projectTableName: string, searchText: string, size?: number, options?: { minCosine?: number | number[], labelMinCosine?: number | number[], labelTopK?: number | number[], labelDelta?: number | number[], bestOfSimilarSetsOnly?: boolean | boolean[], splitByTier?: boolean | boolean[] }): Promise<Record<string, any>>;
  getProjectSavedSearches(projectTableName: string): Promise<Record<string, any>>;
  getSavedSearchById(searchId: number): Promise<SearchDisplay>;
  saveProjectPhotosSearch(projectTableName: string, options?: { searchName?: string | string[], andParams?: any, andStringParams?: any, orParams?: any, orStringParams?: any, notParams?: any, notStringParams?: any, dateMin?: string | string[], dateMax?: string | string[], dateNullAnd?: boolean | boolean[], dateNullOr?: boolean | boolean[], dateOrder?: string | string[], customAlbumId?: number | number[], bestOfSimilarSetsOnly?: boolean | boolean[], themedAlbumId?: number | number[], curatedAlbumId?: any, splitByTier?: boolean | boolean[] }): Promise<Record<string, any>>;
  deleteSavedSearchById(searchId: number): Promise<Record<string, any>>;
}

export class Subscription {
  createSubscription(projectTableName: string, targets: any, callbackUrl?: string): Promise<SubscriptionActivated>;
  verifySubscription(subscriptionId: string): Promise<SubscriptionActivated>;
  listSubscriptions(): Promise<SubscriptionDisplay[]>;
  listSubscriptionEvents(subscriptionId: string, options?: { since?: string | string[], limit?: number | number[] }): Promise<EventPage>;
  updateSubscription(subscriptionId: string, body?: { callbackUrl?: string, targets?: any }): Promise<SubscriptionDisplay>;
  deleteSubscription(subscriptionId: string): Promise<Record<string, any>>;
  rotateSubscriptionSecret(subscriptionId: string): Promise<SubscriptionActivated>;
}

export class ThemedAlbums {
  createThemedAlbum(projectTableName: string, name: string, description?: string, confidenceValue?: number): Promise<ThemedAlbumDisplay>;
  getAllProjectThemedAlbums(projectTableName: string): Promise<ThemedAlbumDisplay[]>;
  getThemedAlbumPhotos(albumId: number, options?: { ascOrDesc?: string | string[], lastId?: number | number[], limit?: number | number[], confidenceValue?: number | number[] }): Promise<any[]>;
  getThemedAlbumPhotosRanked(albumId: number, options?: { ascOrDesc?: string | string[], lastId?: number | number[], limit?: number | number[], confidenceValue?: number | number[] }): Promise<Record<string, any>>;
  getThemedAlbumById(albumId: number): Promise<ThemedAlbumDisplay>;
  updateThemedAlbum(albumId: number, body?: { name?: string, description?: string, confidenceValue?: number }): Promise<ThemedAlbumDisplay>;
  deleteThemedAlbum(albumId: number): Promise<Record<string, any>>;
  convertThemedAlbumToCustom(albumId: number): Promise<CuratedAlbumDisplay>;
}

export class Users {
  createUser(name: string, email: string, accountType: number, companyId?: number, profilePicture?: string, paymentPlanType?: string): Promise<UserDisplay>;
  createUserAndCompany(name: string, email: string, password: string, companyId?: number, profilePicture?: string, paymentPlanType?: string, companyName?: string, credits?: number, options?: { inviteToken?: string | string[] }): Promise<UserDisplay>;
  changePassword(oldPassword: string, newPassword: string): Promise<Record<string, any>>;
  getUserId(): Promise<Record<string, any>>;
  getUser(userId: number): Promise<UserDisplayWithCompanyPermissions>;
  getAllUsersByCompany(companyId: number, options?: { sortBy?: string | string[], sortDir?: string | string[] }): Promise<UserDisplayWithLastActive[]>;
  getAllUsers(ascOrDesc: string, options?: { lastId?: number | number[], limit?: number | number[] }): Promise<UserDisplayForAdmin[]>;
  updateUser(userId: number, body?: { name?: string, email?: string, password?: string, companyId?: number, accountType?: number, profilePicture?: string, location?: string, phoneNumber?: string, birthday?: string }): Promise<UserDisplay>;
  updateUserByAdmin(userId: number, body?: { name?: string, email?: string, password?: string, companyId?: number, accountType?: number, profilePicture?: string, location?: string, phoneNumber?: string, birthday?: string }): Promise<UserDisplay>;
  deleteUser(userId: number, options?: { newCompanyOwnerId?: number | number[] }): Promise<Record<string, any>>;
}

export class Webhookreceiver {
  listSubscriptionEvents(subscriptionId: string, options?: { since?: string | string[], limit?: number | number[], wait?: number | number[], includeHeavy?: boolean | boolean[] }): Promise<Record<string, any>>;
}

export class MediaViz {
  constructor(config?: MediaVizConfig);
  authenticate(): Promise<TokenResponse>;
  getAuthorizationUrl(state?: string): Promise<AuthorizationUrlResult>;
  handleCallback(code: string, codeVerifier: string): Promise<TokenResponse>;
  setTokens(accessToken: string, refreshToken: string): void;
  readonly accessToken: string | null;
  readonly refreshToken: string | null;
  readonly aiModelCredits: AiModelCredits;
  readonly admin: Admin;
  readonly company: Company;
  readonly curatedAlbums: CuratedAlbums;
  readonly customAlbums: CustomAlbums;
  readonly emailTokens: EmailTokens;
  readonly health: Health;
  readonly keywords: Keywords;
  readonly oAuthAuthorization: OauthAuthorization;
  readonly oAuthClients: OauthClients;
  readonly oAuthToken: OauthToken;
  readonly oauthLogin: OauthLogin;
  readonly person: Person;
  readonly photoUpload: Photoupload;
  readonly photos: Photos;
  readonly projects: Projects;
  readonly search: Search;
  readonly subscription: Subscription;
  readonly themedAlbums: ThemedAlbums;
  readonly users: Users;
  readonly webhookReceiver: Webhookreceiver;
  readonly webhooks: WebhookConsumer;
}

