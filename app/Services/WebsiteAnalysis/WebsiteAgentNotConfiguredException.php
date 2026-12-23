<?php

namespace App\Services\WebsiteAnalysis;

use RuntimeException;

/** A Web Stamp CMS site answered /ws-agent with "not_configured": its ws-config.php (with the CRM token hash) is missing. */
class WebsiteAgentNotConfiguredException extends RuntimeException {}
