export interface SlackChannel {
  id: string;
  name: string;
  is_channel: boolean;
  is_group: boolean;
  is_im: boolean;
  is_mpim: boolean;
  is_private: boolean;
  created: number;
  is_archived: boolean;
  is_general: boolean;
  unlinked: number;
  name_normalized: string;
  is_shared: boolean;
  is_org_shared: boolean;
  is_member: boolean;
  is_pending_ext_shared: boolean;
  pending_shared: string[];
  context_team_id: string;
  updated: number;
  parent_conversation?: string;
  creator: string;
  is_ext_shared: boolean;
  shared_team_ids: string[];
  pending_connected_team_ids: string[];
  is_pending_ext_shared_with_disconnect: boolean;
  topic: {
    value: string;
    creator: string;
    last_set: number;
  };
  purpose: {
    value: string;
    creator: string;
    last_set: number;
  };
  num_members?: number;
}

export interface SlackMessage {
  type: string;
  ts: string;
  user: string;
  text: string;
  thread_ts?: string;
  reply_count?: number;
  reply_users_count?: number;
  latest_reply?: string;
  reply_users?: string[];
  subscribed?: boolean;
  reactions?: SlackReaction[];
  edited?: {
    user: string;
    ts: string;
  };
}

export interface SlackReaction {
  name: string;
  users: string[];
  count: number;
}

export interface SlackUser {
  id: string;
  team_id: string;
  name: string;
  deleted: boolean;
  color: string;
  real_name: string;
  tz: string;
  tz_label: string;
  tz_offset: number;
  profile: SlackUserProfile;
  is_admin: boolean;
  is_owner: boolean;
  is_primary_owner: boolean;
  is_restricted: boolean;
  is_ultra_restricted: boolean;
  is_bot: boolean;
  is_app_user: boolean;
  updated: number;
  is_email_confirmed: boolean;
  who_can_share_contact_card: string;
}

export interface SlackUserProfile {
  title: string;
  phone: string;
  skype: string;
  real_name: string;
  real_name_normalized: string;
  display_name: string;
  display_name_normalized: string;
  fields: Record<string, any>;
  status_text: string;
  status_emoji: string;
  status_expiration: number;
  avatar_hash: string;
  image_original?: string;
  is_custom_image?: boolean;
  email?: string;
  first_name: string;
  last_name: string;
  image_24: string;
  image_32: string;
  image_48: string;
  image_72: string;
  image_192: string;
  image_512: string;
  image_1024?: string;
  status_text_canonical: string;
  team: string;
}

export interface SlackApiResponse<T = any> {
  ok: boolean;
  error?: string;
  data?: T;
  response_metadata?: {
    next_cursor?: string;
  };
  channels?: SlackChannel[];
  message?: SlackMessage;
  messages?: SlackMessage[];
  members?: SlackUser[];
  profile?: SlackUserProfile;
}

export interface ListChannelsRequest {
  limit?: number;
  cursor?: string;
}

export interface PostMessageRequest {
  channel_id: string;
  text: string;
}

export interface ReplyToThreadRequest {
  channel_id: string;
  thread_ts: string;
  text: string;
}

export interface AddReactionRequest {
  channel_id: string;
  timestamp: string;
  reaction: string;
}

export interface GetChannelHistoryRequest {
  channel_id: string;
  limit?: number;
}

export interface GetThreadRepliesRequest {
  channel_id: string;
  thread_ts: string;
}

export interface GetUsersRequest {
  cursor?: string;
  limit?: number;
}

export interface GetUserProfileRequest {
  user_id: string;
}

export interface SlackOperationResult<T = any> {
  success: boolean;
  data?: T;
  error?: string;
}
