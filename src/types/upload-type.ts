
export type Props = {
  projectId: string;
  apiFileId?: string;
};

export type PropBtnUpload = {
  disabled?: boolean;
  disabledLabel?: string;
};

export type ConfirmUploadDialogProps = {
  open: boolean;
  isUploading?: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
};

export type PaginatedResponse<T> = {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
};

export type ExtractPreviewProp = {
  endpoints: PreviewEndpoint[];
  parameters: PreviewParameter[];
  schemas: PreviewSchema[];
  isLoading?: boolean;
};

export type ParametersListProps = {
  parameters: PreviewParameter[];
};

export type SchemaProps = {
  schemas: PreviewSchema[];
};

export type SchemaTableListProps = {
  schemas: PreviewSchema[];
};

export type CustomTabPanelProps = {
  children?: React.ReactNode;
  value: number;
  index: number;
};

export type PageProps = {
  params: Promise<{
    uuid: string;
  }>;
};

export type UploadFileProps = {
  setPreviewEndpoints: React.Dispatch<React.SetStateAction<PreviewEndpoint[]>>;
  setPreviewParameters: React.Dispatch<React.SetStateAction<PreviewParameter[]>>;
  setPreviewSchemas: React.Dispatch<React.SetStateAction<PreviewSchema[]>>;
  setIsPreviewLoading: React.Dispatch<React.SetStateAction<boolean>>;
  isFirstUpload: boolean;
};

export type InputUrlProps = {
  setPreviewEndpoints: React.Dispatch<React.SetStateAction<PreviewEndpoint[]>>;
  setPreviewParameters: React.Dispatch<React.SetStateAction<PreviewParameter[]>>;
  setPreviewSchemas: React.Dispatch<React.SetStateAction<PreviewSchema[]>>;
  setIsPreviewLoading: React.Dispatch<React.SetStateAction<boolean>>;
  isFirstUpload: boolean;
};

export type recentUpload = {
  apiFileId: string;
  projectId: string;
  name: string;
  description: string;
  uploaderName: string;
  versionCount: number;
  createdAt: string;
  updatedAt: string;
  archivedAt: string | null;
  archived: boolean;
};

export type apiFileVersion = {
  versionId: string;
  apiFileId: string;
  versionNumber: number;
  versionName: string;
  description: string;
  status: string;
  parseStatus: string;
  parseError?: string | null;
  createdAt: string;
  updatedAt?: string;
};

export type ApiResponse<T> = {
  data: T;
};


export type uploadByUrlPayload = {
  versionName: string;
  tag: string;
  url: string;
  description: string;
  apiFileName?: string;
};

export type createFile = {
  name: string;
  description: string;
};

export type createApiFileResponse = {
  status: number;
  message: string;
  data: {
    apiFileId: string;
  };
  timestamp: string;
};

export type uplaodByUrlResponse = {
  status: number;
  message: string;
  data: {
    versionId: string;
    apiFileId: string;
    versionNumber: number;
    versionName: string;
    description: string;
    format: string;
    sourceType: string;
    sourceUrl: string;
    status: string;
    parseStatus: string;
    fileSize: number;
    createdByName: string;
  };
  timestamp: string;
};

export type uploadByFilePayload = {
  description: string;
  file: File;
  versionName: string;
  tag: string;
};

export type uploadByFileRespone = {
  status: number;
  message: string;
  data: {
    versionId: string;
    apiFileId: string;
    versionNumber: number;
    versionName: string;
    description: string;
    format: string;
    sourceType: string;
    sourceUrl: string;
    status: string;
    parseStatus: string;
    fileSize: number;
    createdByName: string;
  };
  timestamp: string;
};

export type HttpMethod =
  | "GET"
  | "POST"
  | "PUT"
  | "PATCH"
  | "DELETE"

export type PreviewEndpoint = {
  method: HttpMethod;
  path: string;
  summary: string;
  tags: string[];
};

export type ParameterLocation = "path" | "query" | "header" | "body" | "cookie";

export type ParameterDataType =
  | "integer"
  | "string"
  | "boolean"
  | "array"
  | "object"
  | "number";

export type OpenApiParameter = {
  name?: string;
  in?: ParameterLocation | string;
  required?: boolean;
  schema?: {
    type?: ParameterDataType | string;
  };
};

export type OpenApiSchemaObject = {
  type?: ParameterDataType | string;
  properties?: Record<string, OpenApiSchemaObject>;
  required?: string[];
  items?: OpenApiSchemaObject;
  $ref?: string;
  allOf?: OpenApiSchemaObject[];
  oneOf?: OpenApiSchemaObject[];
  anyOf?: OpenApiSchemaObject[];
};

export type OpenApiOperation = {
  summary?: string;
  description?: string;
  tags?: string[];
  parameters?: OpenApiParameter[];
};

export type OpenApiDocument = {
  openapi?: string;
  swagger?: string;
  info?: {
    title?: string;
    version?: string;
  };
  paths?: Record<string, Record<string, OpenApiOperation>>;
  components?: {
    schemas?: Record<string, OpenApiSchemaObject>;
  };
  definitions?: Record<string, OpenApiSchemaObject>;
};

export type ExtractPreviewProps = {
  endpoints: PreviewEndpoint[];
};
export type EndpointListProps = {
  endpoints: PreviewEndpoint[];
};


export type PreviewParameter = {
  no: number;
  name: string;
  location: ParameterLocation;
  type: ParameterDataType;
  required: boolean;
};

export type ParameterListProps = {
  parameters: PreviewParameter[];
};

export type PreviewSchemaField = {
  no: number;
  name: string;
  type: ParameterDataType;
  required: boolean;
};

export type PreviewSchema = {
  name: string;
  fields: PreviewSchemaField[];
};

export type NavigatorWithConnection = Navigator & {
  connection?: {
    downlink?: number;
  };
};

export type UploadRouteErrorBody = {
  detail?: string;
  message?: string;
  error?: string;
  title?: string;
};

export type UploadedFile = {
  id: string;
  name: string;
  size: number;
  type: string;
  progress: number;
  file: File;
  failed?: boolean;
};

export type UploaderProps = {
  accept?: string;
  maxFiles?: number;
  maxSize?: number;
  hint?: string;
  dropZoneClassName?: string;
  listClassName?: string;
  onFilesChange?: (files: File[]) => void;
  showButtonUpload?: boolean;
  setPreviewEndpoints?: React.Dispatch<React.SetStateAction<PreviewEndpoint[]>>;
  setPreviewParameters?: React.Dispatch<React.SetStateAction<PreviewParameter[]>>;
  setPreviewSchemas?: React.Dispatch<React.SetStateAction<PreviewSchema[]>>;
  setIsPreviewLoading?: React.Dispatch<React.SetStateAction<boolean>>;
};
export type VersionEndpointSignature = {
  httpMethod: string;
  path: string;
};

export type VersionEndpointResponse = {
  httpMethod?: string;
  path?: string;
};

export type PageResponse<T> = {
  content?: T[];
  page?: number;
  totalPages?: number;
  last?: boolean;
};
